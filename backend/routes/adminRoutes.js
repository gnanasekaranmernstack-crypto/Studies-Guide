import { loginAdmin, resetPassword, getAdminProfile, updateAdminProfile } from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/login', loginAdmin);
router.post('/reset-password', resetPassword);
router
  .route('/profile')
  .get(protect, getAdminProfile)
  .put(protect, updateAdminProfile);

export default router;
