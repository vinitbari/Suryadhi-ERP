import { Router } from 'express';
import { operationsController } from './controller';
import { authenticate, authorize, schoolScope } from '../../middleware';

const router = Router();

// Protect all operations routes with authentication, role authorization, and tenant scoping
router.use(authenticate);
router.use(authorize('SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER'));
router.use(schoolScope);

// Purchase Orders
router.get('/purchase-orders', (req, res) => operationsController.getPurchaseOrders(req, res));
router.get('/purchase-orders/:id', (req, res) => operationsController.getPurchaseOrderById(req, res));
router.post('/purchase-orders', authorize('SUPER_ADMIN', 'SCHOOL_ADMIN'), (req, res) => operationsController.createPurchaseOrder(req, res));
router.put('/purchase-orders/:id/status', authorize('SUPER_ADMIN', 'SCHOOL_ADMIN'), (req, res) => operationsController.updatePurchaseOrderStatus(req, res));
router.put('/purchase-orders/:id/verify-payment', authorize('SUPER_ADMIN'), (req, res) => operationsController.verifyPurchaseOrderPayment(req, res));
router.put('/purchase-orders/:id/dispatch', authorize('SUPER_ADMIN'), (req, res) => operationsController.dispatchPurchaseOrder(req, res));
router.delete('/purchase-orders/:id', authorize('SUPER_ADMIN', 'SCHOOL_ADMIN'), (req, res) => operationsController.deletePurchaseOrder(req, res));

// Shortage & Damage Reports
router.get('/shortage-reports', operationsController.getShortageReports);
router.get('/shortages', operationsController.getShortageReports);
router.post('/shortage-reports', operationsController.createShortageReport);
router.put('/shortage-reports/:id/resolve', authorize('SUPER_ADMIN', 'SCHOOL_ADMIN'), operationsController.resolveShortageReport);

// Exchange Orders
router.get('/exchange-orders', operationsController.getExchangeOrders);
router.post('/exchange-orders', authorize('SUPER_ADMIN', 'SCHOOL_ADMIN'), operationsController.createExchangeOrder);
router.put('/exchange-orders/:id/status', authorize('SUPER_ADMIN', 'SCHOOL_ADMIN'), operationsController.updateExchangeOrderStatus);

export default router;
