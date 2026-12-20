# ☁️ AWS Static Website Hosting

A modern, responsive personal portfolio website hosted using Amazon S3 and Amazon CloudFront.

## 🌐 Live Demo

https://d2ffzi3p3tzsd1.cloudfront.net/

## 🚀 Features

- Responsive portfolio design
- Amazon S3 static content hosting
- Amazon CloudFront CDN
- Origin Access Control (OAC)
- HTTPS secure access
- Custom 403 and 404 error pages
- CloudFront cache invalidation
- Mobile and desktop compatibility
- Error-free console during final testing

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Amazon S3
- Amazon CloudFront
- AWS WAF

## 🏗️ Architecture

```mermaid
flowchart TD
    A[User / Browser] -->|HTTPS| B[Amazon CloudFront]
    W[AWS WAF] --- B
    B --> C[Origin Access Control]
    C --> D[Private Amazon S3 Bucket]
    D --> E[HTML CSS JavaScript]
    D --> F[Custom Error Page]
```

## 📂 Project Structure

```text
aws-static-website-hosting/
├── index1.html
├── style.css
├── script.js
├── 404.html
└── README.md
```
## 🎯 Learning Outcomes

- AWS cloud fundamentals
- Static website deployment
- Content delivery networks
- Secure cloud storage access
- Cache management
- Website troubleshooting

## 👨‍💻 Author

**Muthukumar M**

B.Tech Artificial Intelligence and Data Science

Cyber Security Enthusiast | AWS Cloud Learner

## ⭐ Support

If you find this project useful, give this repository a star!

---

Built with HTML, CSS, JavaScript and AWS Cloud.
