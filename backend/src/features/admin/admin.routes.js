import { Router } from "express";
import { ensureDatabaseConnection } from "../../app/database/connection.js";
import { noStoreCacheMiddleware } from "../../app/middleware/security-headers.middleware.js";
import { validate } from "../../app/middleware/validate.middleware.js";
import { idParamSchema } from "../../shared/validators/common.validator.js";
import { createVerifyAdmin } from "../auth/middleware/auth.middleware.js";
import {
  commentAppealBodySchema,
  commentModerationBodySchema,
  contentStatusBodySchema,
  createBookBodySchema,
  createJournalBodySchema,
  createNoteBodySchema,
  createProjectBodySchema,
  enquiryStatusBodySchema,
  statusBodySchema,
  updateBookBodySchema,
  updateJournalBodySchema,
  updateProjectBodySchema,
  updateNoteBodySchema,
  adminCommentsQuerySchema,
  adminListQuerySchema,
  journalStatusBodySchema
} from "./admin.validators.js";
import { createAdminController } from "./admin.controller.js";
import { mediaUploadSignatureSchema } from "./admin.validators.js";

export function createAdminRouter(deps = {}) {
  const router = Router();
  const controller = createAdminController();
  const ensureDb = deps.ensureDbMiddleware || ensureDatabaseConnection;
  const verifyAdminMiddleware =
    deps.verifyAdminMiddleware ||
    createVerifyAdmin({
      authConfig: deps.authConfig,
      enforceAccountLookup: Boolean(deps.findAdminById),
      findAdminById: deps.findAdminById
    });

  router.use(noStoreCacheMiddleware);
  router.use(ensureDb, verifyAdminMiddleware);

  router.get("/dashboard", controller.dashboard);
  router.get("/analytics", controller.analytics);
  router.get("/history", controller.history);
  router.get("/categories", controller.listCategories);
  router.get("/media", controller.listMedia);
  router.post("/media/upload-signature", validate({ body: mediaUploadSignatureSchema }), controller.createMediaUploadSignature);

  router.get("/users", validate({ query: adminListQuerySchema }), controller.listUsers);
  router.get("/users/:id", validate({ params: idParamSchema }), controller.getUser);

  router.get("/projects", validate({ query: adminListQuerySchema }), controller.listProjects);
  router.post("/projects", validate({ body: createProjectBodySchema }), controller.createProject);
  router.get("/projects/:id", validate({ params: idParamSchema }), controller.getProject);
  router.put(
    "/projects/:id",
    validate({ params: idParamSchema, body: updateProjectBodySchema }),
    controller.updateProject
  );
  router.patch(
    "/projects/:id/status",
    validate({ params: idParamSchema, body: contentStatusBodySchema }),
    controller.updateProjectStatus
  );
  router.delete("/projects/:id", validate({ params: idParamSchema }), controller.deleteProject);

  router.get("/journal", validate({ query: adminListQuerySchema }), controller.listJournal);
  router.post("/journal", validate({ body: createJournalBodySchema }), controller.createJournal);
  router.get("/journal/:id", validate({ params: idParamSchema }), controller.getJournal);
  router.put(
    "/journal/:id",
    validate({ params: idParamSchema, body: updateJournalBodySchema }),
    controller.updateJournal
  );
  router.patch(
    "/journal/:id/status",
    validate({ params: idParamSchema, body: journalStatusBodySchema }),
    controller.updateJournalStatus
  );
  router.delete("/journal/:id", validate({ params: idParamSchema }), controller.deleteJournal);

  router.get("/books", validate({ query: adminListQuerySchema }), controller.listBooks);
  router.post("/books", validate({ body: createBookBodySchema }), controller.createBook);
  router.get("/books/:id", validate({ params: idParamSchema }), controller.getBook);
  router.put(
    "/books/:id",
    validate({ params: idParamSchema, body: updateBookBodySchema }),
    controller.updateBook
  );
  router.patch(
    "/books/:id/status",
    validate({ params: idParamSchema, body: contentStatusBodySchema }),
    controller.updateBookStatus
  );
  router.delete("/books/:id", validate({ params: idParamSchema }), controller.deleteBook);

  router.get("/notes", validate({ query: adminListQuerySchema }), controller.listNotes);
  router.post("/notes", validate({ body: createNoteBodySchema }), controller.createNote);
  router.get("/notes/:id", validate({ params: idParamSchema }), controller.getNote);
  router.put(
    "/notes/:id",
    validate({ params: idParamSchema, body: updateNoteBodySchema }),
    controller.updateNote
  );
  router.patch(
    "/notes/:id/status",
    validate({ params: idParamSchema, body: contentStatusBodySchema }),
    controller.updateNoteStatus
  );
  router.delete("/notes/:id", validate({ params: idParamSchema }), controller.deleteNote);

  router.get("/comments", validate({ query: adminCommentsQuerySchema }), controller.listComments);
  router.get("/comments/:id", validate({ params: idParamSchema }), controller.getComment);
  router.patch(
    "/comments/:id/moderation",
    validate({ params: idParamSchema, body: commentModerationBodySchema }),
    controller.moderateComment
  );
  router.patch(
    "/comments/:id/appeal",
    validate({ params: idParamSchema, body: commentAppealBodySchema }),
    controller.updateCommentAppeal
  );

  router.get("/enquiries", validate({ query: adminListQuerySchema }), controller.listEnquiries);
  router.get("/enquiries/:id", validate({ params: idParamSchema }), controller.getEnquiry);
  router.patch(
    "/enquiries/:id",
    validate({ params: idParamSchema, body: enquiryStatusBodySchema }),
    controller.updateEnquiry
  );

  router.get("/issue-reports", validate({ query: adminListQuerySchema }), controller.listIssueReports);
  router.get("/issue-reports/:id", validate({ params: idParamSchema }), controller.getIssueReport);
  router.patch(
    "/issue-reports/:id",
    validate({ params: idParamSchema, body: statusBodySchema }),
    controller.updateIssueReport
  );

  return router;
}

export default createAdminRouter;
