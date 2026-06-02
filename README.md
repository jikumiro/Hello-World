# Hello World - Next.js Application

Một ứng dụng web đơn giản "Hello World" được xây dựng bằng **Next.js 14** (App Router) và **CSS thuần** (không sử dụng Tailwind hay CSS-in-JS).

## 📋 Yêu cầu

- Node.js 18.17 trở lên
- npm hoặc yarn

## 🚀 Cài đặt và Chạy

### 1. Cài đặt dependencies
```bash
npm install
# hoặc
yarn install
```

### 2. Chạy development server
```bash
npm run dev
# hoặc
yarn dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt để xem kết quả.

### 3. Build production
```bash
npm run build
npm start
# hoặc
yarn build
yarn start
```

## 📁 Cấu trúc Dự Án

```
├── app/
│   ├── layout.tsx         # Root layout - wrapper chính của toàn bộ app
│   ├── page.tsx           # Trang Home (/)
│   └── globals.css        # CSS global với variables và animations
├── package.json           # Dependencies và scripts
├── tsconfig.json         # TypeScript configuration
├── next.config.js        # Next.js configuration
├── README.md             # File này
└── .gitignore            # Git ignore rules
```

## 📄 Giải Thích Từng File

### `app/layout.tsx`
- **Mục đích**: Root layout bao bọc toàn bộ ứng dụng
- **Chứa**: HTML structure, metadata, viewport meta tag
- **Tác dụng**: Cài đặt SEO, title, description, charset

### `app/page.tsx`
- **Mục đích**: Trang chính (home page) của ứng dụng
- **Hiển thị**: 
  - Tiêu đề "Hello, World!" (h1)
  - Đoạn mô tả về ứng dụng (paragraphs)
  - Footer với năm hiện tại
- **Features**: TypeScript, component-based structure

### `app/globals.css`
- **Mục đích**: Stylesheet toàn cục cho ứng dụng
- **Chứa**:
  - CSS Variables (màu sắc, font, spacing)
  - Reset styles
  - Typography
  - Layout & Container
  - Animations (fadeIn, slideUp)
  - Responsive design (media queries)
  - Accessibility (prefers-reduced-motion)
  - Dark mode support (prefers-color-scheme)

### `package.json`
- **Dependencies**:
  - `next`: Framework React
  - `react`: Library UI
  - `react-dom`: DOM rendering
- **Scripts**:
  - `dev`: Chạy development server
  - `build`: Build production
  - `start`: Start production server
  - `lint`: Lint code

### `tsconfig.json`
- **Mục đích**: Cấu hình TypeScript
- **Chứa**: Compiler options, module resolution, paths

### `next.config.js`
- **Mục đích**: Cấu hình Next.js
- **Chứa**: Cấu hình build, optimization options

## 🎨 Features

### 1. **Responsive Design**
- Mobile-first approach
- Breakpoints: 768px (tablet), 480px (mobile)
- Font size scale down trên thiết bị nhỏ
- Padding/spacing tự động điều chỉnh

### 2. **Animations**
- **Fade-in**: Nội dung mờ dần xuất hiện khi load
- **Slide-up**: Các phần tử trượt lên từ dưới
- **Hover effect**: Tiêu đề zoom in khi hover
- Smooth transitions (0.3s)

### 3. **CSS Variables**
```css
--color-primary: Màu chính (xanh)
--color-text: Màu chữ tối (dark mode)
--color-background: Màu nền trắng (light mode)
--font-family-sans: Font chữ chính
--spacing-unit: Unit spacing (1rem)
```

### 4. **Accessibility**
- Support `prefers-reduced-motion` cho người có rối loạn chuyển động
- Semantic HTML (h1, p, main)
- Proper meta tags
- Font size >= 16px for mobile

### 5. **Dark Mode**
- Hỗ trợ `prefers-color-scheme: dark`
- Tự động thay đổi màu sắc
- Không cần plugin, chỉ CSS media query

## 📱 Responsive Breakpoints

| Device | Width | CSS |
|--------|-------|-----|
| Desktop | 769px+ | Default |
| Tablet | 481px - 768px | Font size giảm |
| Mobile | < 480px | H1: 2rem, P: 0.95rem |

## 🔧 Customization

### Thay đổi màu sắc
Sửa trong `app/globals.css`:
```css
:root {
  --color-primary: #2563eb; /* Thay đổi màu xanh */
  --color-text: #1f2937; /* Thay đổi màu chữ */
}
```

### Thay đổi font
Sửa trong `app/globals.css`:
```css
:root {
  --font-family-sans: 'Segoe UI', sans-serif; /* Font mới */
}
```

### Thay đổi animation duration
Sửa trong `.content` class:
```css
animation: fadeIn 0.8s ease-out; /* 0.8s là duration */
```

## 🚦 Performance

- **Zero CSS-in-JS overhead**: Sử dụng CSS thuần
- **No external UI libraries**: Lightweight (no Tailwind)
- **Fast load time**: Minimal CSS bundle
- **Optimized images**: Next.js image optimization support
- **Font optimization**: System fonts (no external font requests)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📖 Tài Liệu Tham Khảo

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [CSS Variables](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [Media Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries)

## 📝 License

MIT - Tự do sử dụng cho mục đích cá nhân hoặc thương mại.

## 👤 Author

Created with ❤️ using Next.js and pure CSS
