import { Router } from "express";
import { db, commentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateCommentParams, CreateCommentBody, ListCommentsParams } from "@workspace/api-zod";

const router = Router();

// A API pública só lê e devolve os campos visíveis. Vale também para registros antigos.
const publicFields = {
  id: commentsTable.id,
  postId: commentsTable.postId,
  authorName: commentsTable.authorName,
  content: commentsTable.content,
  createdAt: commentsTable.createdAt,
};

function publicComment(row: Pick<typeof commentsTable.$inferSelect, keyof typeof publicFields>) {
  return {
    id: row.id,
    postId: row.postId,
    authorName: row.authorName,
    content: row.content,
    createdAt: row.createdAt.toISOString(),
  };
}

// GET /posts/:postId/comments
router.get("/posts/:postId/comments", async (req, res) => {
  const parsed = ListCommentsParams.safeParse({ postId: Number(req.params.postId) });
  if (!parsed.success || !Number.isSafeInteger(parsed.data.postId) || parsed.data.postId < 1) {
    res.status(400).json({ error: "Invalid postId" });
    return;
  }

  const comments = await db
    .select(publicFields)
    .from(commentsTable)
    .where(eq(commentsTable.postId, parsed.data.postId))
    .orderBy(commentsTable.createdAt);

  res.json(comments.map(publicComment));
});

// POST /posts/:postId/comments
router.post("/posts/:postId/comments", async (req, res) => {
  const paramsParsed = CreateCommentParams.safeParse({ postId: Number(req.params.postId) });
  const bodyParsed = CreateCommentBody.safeParse(req.body);

  if (
    !paramsParsed.success ||
    !Number.isSafeInteger(paramsParsed.data.postId) ||
    paramsParsed.data.postId < 1 ||
    !bodyParsed.success
  ) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  const [comment] = await db
    .insert(commentsTable)
    .values({
      postId: paramsParsed.data.postId,
      authorName: bodyParsed.data.authorName,
      content: bodyParsed.data.content,
    })
    .returning(publicFields);

  res.status(201).json(publicComment(comment));
});

export default router;
