import { Router } from 'express';
import { academicsController } from './controller';
import { authenticate, schoolScope } from '../../middleware';

const router = Router();

// Protect all routes with authentication and tenant scoping
router.use(authenticate);
router.use(schoolScope);

// Subjects
router.post('/subjects', academicsController.createSubject);
router.get('/subjects', academicsController.getSubjects);

// Exams
router.post('/exams', academicsController.createExam);
router.get('/exams', academicsController.getExams);

// Assessments & Marks
router.post('/assessments', academicsController.createAssessment);
router.post('/marks', academicsController.enterMarks);
router.get('/assessments/:assessmentId/marks', academicsController.getMarks);

export default router;
