import { defineQuery } from 'groq';

export const homePageQuery = defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  _id,
  heading
}`);

export const allFactsQuery = defineQuery(`*[_type == "factsAboutMe"] | order(dateEntered desc){
  _id,
  fact,
  dateEntered,
  categories[]->{
    _id,
    category
  }
}`);

export const allBlogPostsQuery = defineQuery(`*[_type == "blog"] | order(_createdAt desc){
  _id,
  _type,
  title,
  slug,
  featuredImage,
  excerpt,
  content,
  _updatedAt
}`);

export const allProjectsQuery = defineQuery(`*[_type == "projects"] | order(_createdAt desc){
  _id,
  _type,
  title,
  slug,
  featuredImage,
  description,
  content,
  _updatedAt
}`);

export const allBlogAndProjectsQuery =
	defineQuery(`*[_type in ["blog", "projects"]] | order(_createdAt desc){
  _id,
  _type,
  title,
  slug,
  featuredImage,
  excerpt,
  description,
  content,
  _updatedAt
}`);

export const blogPostQuery = defineQuery(`*[_type == "blog" && slug.current == $slug][0]{
  _id,
  _type,
  title,
  slug,
  featuredImage,
  excerpt,
  content,
  _updatedAt,
  _createdAt
}`);

export const projectQuery = defineQuery(`*[_type == "projects" && slug.current == $slug][0]{
  _id,
  _type,
  title,
  slug,
  featuredImage,
  description,
  url,
  content,
  publishedAt,
  technologies[]->{
    _id,
    name,
    logo,
    url
  },
  _updatedAt,
  _createdAt
}`);
