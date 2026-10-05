/**
 * Shouts/Post Page
 * 
 * @page
 * @route /dashboard/shouts-post
 */

'use client';

import DashboardLayout from '@/components/common/DashboardLayout';
import { PostManagement } from '@/components/dashboard/PostManagement';

export default function ShoutsPostPage() {
  return (
    <DashboardLayout>
      <div className="p-6 w-full">
        <PostManagement />
      </div>
    </DashboardLayout>
  );
}

