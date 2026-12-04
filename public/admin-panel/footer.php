<?php
/**
 * Admin Panel Footer
 */
?>
        </div> <!-- .admin-body -->
    </main> <!-- .admin-main -->
</div> <!-- .admin-wrapper -->

<!-- Toast Notification Container -->
<div id="toastContainer" style="position: fixed; bottom: 24px; right: 24px; z-index: 9999; display: flex; flex-direction: column; gap: 8px;"></div>

<script src="assets/admin.js"></script>
<script>
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
</script>
</body>
</html>
