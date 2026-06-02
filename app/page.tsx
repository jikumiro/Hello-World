/**
 * Home Page Component
 * 
 * Đây là trang chính (index) của ứng dụng.
 * Hiển thị tiêu đề "Hello, World!" và một đoạn mô tả ngắn.
 * 
 * File này tương ứng với route: /
 */
export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <main className="container">
      {/* Content wrapper với hiệu ứng fade-in */}
      <div className="content">
        {/* Tiêu đề chính với gradient color và hiệu ứng hover */}
        <h1 className="hello-title">Hello, World!</h1>

        {/* Đoạn mô tả với animation slideUp */}
        <p className="description">
          Chào mừng bạn đến với ứng dụng Hello World được xây dựng bằng{' '}
          <strong>Next.js 14</strong> và <strong>CSS thuần</strong>.
        </p>

        {/* Thông tin bổ sung */}
        <p className="description">
          Trang web này được thiết kế để responsive trên cả mobile và desktop,
          với các hiệu ứng animate đơn giản và giao diện sạch.
        </p>

        {/* Footer text với animation */}
        <p className="subtitle">
          Được tạo vào năm {currentYear} • Made with ❤️ using React & Next.js
        </p>
      </div>
    </main>
  );
}
