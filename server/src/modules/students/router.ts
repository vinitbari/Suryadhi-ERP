import { Router } from 'express';
import { studentController } from './controller';
import { authenticate, schoolScope } from '../../middleware';

const router = Router();

// Protect all routes with authentication and tenant scoping
router.use(authenticate);
router.use(schoolScope);

// Student Profile
router.get('/:id', studentController.getStudentProfile);

// Documents
router.post('/documents', studentController.uploadDocument);
router.get('/:studentId/documents', studentController.getDocuments);
router.put('/documents/:documentId/verify', studentController.verifyDocument);

export default router;
