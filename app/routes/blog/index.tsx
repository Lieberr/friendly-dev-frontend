import { useState } from "react";
import type { Route } from "./+types/index";
import type { PostMeta, StrapiResponse, StrapiProject, StrapiPost } from "~/types";
import PostCard from "~/components/PostCard";
import Pagination from "~/components/Pagination";
import PostFilter from "~/components/PostFilter";

export async function loader({request}: Route.LoaderArgs):Promise<{posts: PostMeta[]}> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/posts?populate=image&sort=date:desc`)

    if(!res.ok) throw new Error('Failed to fech data');

    const json:StrapiResponse<StrapiPost> = await res.json();

    const posts = json.data.map((item) => ({
        id: item.id,
        title: item.title,
        excerpt: item.excerpt,
        slug: item.slug,
        date: item.date,
        body: item.body,
        image: item.image?.url ? `${item.image.url}` : '/images/no-image.png',
    }))

    return {posts}
}

const BlogPage = ({loaderData}: Route.ComponentProps) => {

    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 4;

    const {posts} = loaderData;

    const filteredPost = posts.filter((post) => {
        const query = searchQuery.toLowerCase();
        return (
            post.title.toLowerCase().includes(query) ||
            post.excerpt.toLowerCase().includes(query)
        )
    })


    const totalPages = Math.ceil(filteredPost.length / postsPerPage);

    const indexOfLast = currentPage * postsPerPage;
    const indexOfFirts = indexOfLast - postsPerPage

    const currentPosts = filteredPost.slice(indexOfFirts, indexOfLast)

    return ( 
        <div className="max-w-3xl mx-auto mt-10 px-6 py-6 bg-gray-900">
            <h2 className="text-3xl text-white font-bold mb-8">
               📓 Blog
            </h2>

            <PostFilter searchQuery={searchQuery} onSearchChange={(query) => {
                setSearchQuery(query);
                setCurrentPage(1);
            }}/>
            
            <div className="space-y-7">
                {currentPosts.length === 0 ? (
                    <p className="text-gray-400 text-center">
                        No Posts Found
                    </p>
                ) : (
                    currentPosts.map((post) => (
                        <PostCard post={post} key={post.slug}/>
            ))
                )}
            </div>

            {
                totalPages > 1 && (
                    <Pagination currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => setCurrentPage(page)}/>
                )
            }
        </div>
     );
}
 
export default BlogPage;