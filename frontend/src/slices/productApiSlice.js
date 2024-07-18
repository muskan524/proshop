
import { PRODUCT_URL, UPLOADS_URL } from "../constant";
import { apiSlice } from "./apiSlices.js";

export const productApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: ({pageNumber, keyword}) => ({
                url: PRODUCT_URL,
                params: {
                     keyword,
                     pageNumber}
            }),
            providesTags: ['Products'],
            keepUnusedDataFor: 5,
        }),
        getProductDetails: builder.query({
            query: (productId)=>({
                url: `${PRODUCT_URL}/${productId}`
            }),
            keepUnusedDataFor: 5,
        }),
        createProduct: builder.mutation({
            query: () => ({
                url: PRODUCT_URL,
                method:'POST'
            }),
            invalidatesTages: ['Product'],
        }),
        updateProduct: builder.mutation({
            query: (data) => ({
                url: `${PRODUCT_URL}/${data.productId}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['Products']
        }),
        uploadProductImage: builder.mutation({
            query: (data) => ({
                url: UPLOADS_URL,
                method: 'POST',
                body: data,
            })
        }),
        deleteProduct: builder.mutation({
            query: (productId) => ({
                url: `${PRODUCT_URL}/${productId}`,
                method: 'DELETE',

            }),
            providesTags: ['Product'],
        }),
        createReview: builder.mutation({
            query: (data) => ({
              url: `${PRODUCT_URL}/${data.productId}/reviews`,
              method: 'POST',
              body: data,
            }),
            invalidatesTags: ['Product'],
          }),
          getTopProduct: builder.query({
            query: () => ({
                url: `${PRODUCT_URL}/top`
            }),
            keepUnusedDataFor: 5,
          })
    }),
});

export const { useGetProductsQuery ,
               useGetProductDetailsQuery,
               useCreateProductMutation,
                useUpdateProductMutation,
                 useUploadProductImageMutation,
                 useDeleteProductMutation,
                 useCreateReviewMutation,
                 useGetTopProductQuery
} = productApiSlice;


 
 