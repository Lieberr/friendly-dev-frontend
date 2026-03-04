# 💼 React Portfólio Project

This project is a professional portfolio developed in React with TypeScript, focused on modern best practices for front-end development, advanced routing, and optimized rendering.

The application was built using React Router with Data APIs, exploring concepts such as SSR (Server-Side Rendering), Client Hydration, Loaders, Actions, dynamic routes, and reusable layouts.

![React Portfólio Project Preview](./public/images/Portfólio%20Project.png)

# Technologies Used

- React
- TypeScript
- React Router v7
- Tailwind CSS
- Vite
- Git & GitHub



# Technical Highlights

- Server-side rendering
- Hot Module Replacement (HMR)
- Asset bundling and optimization
- Data loading and mutations
- TypeScript by default
- TailwindCSS for styling
- [React Router docs](https://reactrouter.com/)



# Route declaration

To create routes, I used a routes.ts file to create all the routes for my website:

```ts

import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
    layout('./routes/layouts/home.tsx', [index("routes/home/index.tsx")]),
    layout('./routes/layouts/main.tsx', [
        route('about', './routes/about/index.tsx'),
        route('contact', './routes/contact/index.tsx'),
        route('projects', './routes/projects/index.tsx'),
        route('projects/:id', './routes/projects/details.tsx'),
        route('blog', './routes/blog/index.tsx'),
        route('blog/:slug', './routes/blog/details.tsx'),
        route('*', './routes/errors/not-found.tsx')

    ])


] satisfies RouteConfig;


```

# Typing to use in React Router

In this project, I used TypeScript's static typing to ensure greater control, making the code more secure, readable, and easier to maintain

```ts

export type Project = {
    id: number;
    documentId: string;
    title: string;
    description: string;
    image: string;
    url: string;
    date: string;
    category: string;
    featured: boolean;
}


export type PostMeta = {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    data: string;
    image: string;
}

export type StrapiResponse<T> = {
    data: T[]
}

export type StrapiProject = {
    id: number;
    documentId: string;
    title: string;
    description: string;
    image?: {
        url: string;
        formats?: {
            thumbnail?: {url: string};
            small?: {url: string};
            medium?: {url: string};
            large?: {url: string};
        }
    }
    url: string;
    date: string;
    category: string;
    featured: boolean;
}


export type StrapiPost = {
    id: number;
    documentId: string;
    title: string;
    slug: string;
    excerpt: string;
    image?: {
        url: string;
        formats?: {
            thumbnail?: {url: string};
            small?: {url: string};
            medium?: {url: string};
            large?: {url: string};
        }
    }

    date: string;

}
```

# 🌎 Live demo

The demo may take up to 50 seconds to load because I'm using a render for backend Deploy

🔗 https://friendly-dev-gustavolieb.vercel.app/


# Completeness

- Organized and scalable project structure
- Layout Routes for reusing infrastructure
- Actions for submitting forms
- Form validation integrated with Actions
- Customized 404 page
- Blog System with Markdown
- Filter and sort posts by date
- Filter by category (Projects & Blog)
- Featured Projects
- Responsive Menu












