# Northline Landing Page (Clone)

Clone giao diện landing page **Northline - Financial Intelligence** (lấy cảm hứng từ shot Dribbble) bằng Next.js.

## Mô tả

- Landing page giới thiệu sản phẩm fintech (transaction intelligence / data enrichment).
- Gồm 11 section: Hero, logo strip, intro + số liệu, pipeline "billions of transactions", khối problem/solution, pipeline 5 lớp, features accordion, cards use-case, testimonial, code block, CTA, footer.
- Có animation nhẹ bằng Framer Motion (reveal khi scroll, marquee, hover).

## Công nghệ

- [Next.js](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- TypeScript

## Cài đặt và chạy

Yêu cầu: Node.js + npm.

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

Build production:

```bash
npm run build
npm run start
```

## Cấu trúc chính

```text
app/
  layout.tsx      # Layout + font + metadata
  page.tsx        # Ghép các section
  globals.css     # Style chung / theme token
components/       # Từng section (Nav, Hero, Logos, ...)
public/assets/    # Ảnh decorative cắt từ shot tham khảo
```

## Ghi chú

- Đây là bản clone phục vụ học tập/tham khảo giao diện.
- Nội dung chữ (copy) được viết lại theo mô tả sản phẩm, không phải bản gốc từng chữ của shot.
- Các ảnh trong `public/assets/` được crop từ shot Dribbble gốc; không dùng cho mục đích thương mại/công khai nếu chưa có quyền phù hợp.
- Nguồn tham khảo: https://dribbble.com/shots/27963807-Northline-Financial-Intelligence-Landing-Page-Animation
