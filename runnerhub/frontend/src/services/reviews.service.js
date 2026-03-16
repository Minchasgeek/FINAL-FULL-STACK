import api from "./api";

export const getReviewsByShoeId = async (shoeId) => {
  const response = await api.get(`/reviews/shoe/${shoeId}`);
  return response.data;
};

export const createReview = async (reviewData) => {
  const response = await api.post("/reviews", reviewData);
  return response.data;
};