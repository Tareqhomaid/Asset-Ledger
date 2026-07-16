import { Router, type IRouter } from "express";
import healthRouter from "./health";
import analysesRouter from "./analyses";
import dashboardRouter from "./dashboard";
import dashboardChatRouter from "./dashboard-chat";
import chatSessionsRouter from "./chat-sessions";

const router: IRouter = Router();

router.use(healthRouter);
router.use(analysesRouter);
router.use(dashboardRouter);
router.use(chatSessionsRouter);
router.use(dashboardChatRouter);

export default router;
