import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "react-router-dom";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { contentApi } from "../../services/api/content.api.js";
import { useAuthStore } from "../../shared/store/auth.store.js";

export function SushiLikeButton({ postId, initialLikesCount = 0, onChange }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const queryClient = useQueryClient();
  const location = useLocation();
  const likesQuery = useQuery({
    queryKey: ["journal-likes", postId],
    queryFn: async () => (await contentApi.getJournalLikes(postId)).data.data,
    enabled: Boolean(postId),
    staleTime: 30000
  });

  const likesCount = likesQuery.data?.likesCount ?? initialLikesCount;
  const liked = likesQuery.data?.liked ?? false;

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await contentApi.setJournalLike(postId);
      return response.data.data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["journal-likes", postId], data);
      onChange?.(data);
    }
  });

  const handleClick = () => {
    if (isAuthenticated) {
      mutation.mutate();
    }
  };

  if (!isAuthenticated) {
    return (
      <Link to="/login" state={{ from: `${location.pathname}${location.search}` }}>
        <SushiButton variant="outline" size="sm" aria-label="Log in to like this article">
          <SushiIcon name="heart" size={16} />
          <SushiText scale={200}>
            {likesCount} {likesCount === 1 ? "Like" : "Likes"}
          </SushiText>
          <SushiText scale={200} className="hidden sm:inline">
            Login to like
          </SushiText>
        </SushiButton>
      </Link>
    );
  }

  return (
    <div className="flex flex-col items-start gap-sushi-nano">
      <SushiButton
        variant={liked ? "solid" : "outline"}
        size="sm"
        loading={mutation.isPending}
        onClick={handleClick}
        aria-pressed={liked}
        aria-label={liked ? "Unlike this article" : "Like this article"}
      >
        <SushiIcon name="heart" size={16} />
        <SushiText scale={200}>
          {likesCount} {liked ? "Liked" : "Likes"}
        </SushiText>
      </SushiButton>

      {likesQuery.isError || mutation.isError ? (
        <SushiText as="p" role="alert" scale={100} className="text-sushi-red-500">
          Unable to update likes. Please try again.
        </SushiText>
      ) : null}
    </div>
  );
}

export default SushiLikeButton;