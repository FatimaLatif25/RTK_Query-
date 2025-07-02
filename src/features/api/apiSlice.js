import { createApi, fetchBaseQuery } from  '@reduxjs/toolkit/query/react'

export const apiSlice = createApi({
  reducerPath: 'api', //optional
  baseQuery: fetchBaseQuery({ baseUrl:'http://localhost:3000/' }),
  tagTypes: ['Post', 'User'],
  endpoints: builder => ({
    getPost: builder.query({
      query: ()=> 'posts',
      providesTags: ['Post']
    }),
    addPost: builder.mutation({
      query: (newPost) => ({
        url: 'posts',
        method: 'POST',
        body: newPost,
      }),
      invalidatesTags: ['Post']
    }),
    deletePost: builder.mutation({
      query: (id) => ({
        url: `posts/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Post']
    }),

    //User
    getUser: builder.query({
      query: () => "users",
      providesTags: ['User']   //Tags cached data for refetch control
    }),
    addUser: builder.mutation({
      query: (newUser) => ({
        url: 'users',
        method: 'Post',
        body: newUser
      }),
      invalidatesTags: ['User']
    }),
    deleteUser: builder.mutation({
      query: (id) => ({
       url: `users/${id}`,
       method: 'DELETE'
      }),
      invalidatesTags: ['User']
    })
    
  })
})

export const { useGetPostQuery, useAddPostMutation, useDeletePostMutation, useAddUserMutation, useGetUserQuery, useDeleteUserMutation} = apiSlice