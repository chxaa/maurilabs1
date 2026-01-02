-- Check if storage buckets exist
SELECT id, name, public FROM storage.buckets WHERE name IN ('blog-images', 'portfolio-images');

-- Check storage policies
SELECT * FROM storage.policies WHERE bucket_id IN ('blog-images', 'portfolio-images');

-- Check a recent blog post's image_url
SELECT id, title, image_url, created_at FROM blog_posts ORDER BY created_at DESC LIMIT 3;
