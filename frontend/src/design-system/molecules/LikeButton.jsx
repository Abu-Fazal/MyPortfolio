import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "react-router-dom";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";
import { contentApi } from "../../services/api/content.api.js";
import { useAuthStore } from "../../shared/store/auth.store.js";

export function LikeButton({ postId, initialLikesCount = 0, onChange }) {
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
        <Button variant="outline" size="sm" aria-label="Log in to like this article">
          <Icon name="heart" size={16} />
          <Text scale={200}>
            {likesCount} {likesCount === 1 ? "Like" : "Likes"}
          </Text>
          <Text scale={200} className="hidden sm:inline">
            Login to like
          </Text>
        </Button>
      </Link>
    );
  }

  return (
    <div className="flex flex-col items-start gap-mono-nano">
      <Button
        variant={liked ? "solid" : "outline"}
        size="sm"
        loading={mutation.isPending}
        onClick={handleClick}
        aria-pressed={liked}
        aria-label={liked ? "Unlike this article" : "Like this article"}
      >
        <Icon name="heart" size={16} />
        <Text scale={200}>
          {likesCount} {liked ? "Liked" : "Likes"}
        </Text>
      </Button>

      {likesQuery.isError || mutation.isError ? (
        <Text as="p" role="alert" scale={100} className="text-mono-coal-500">
          Unable to update likes. Please try again.
        </Text>
      ) : null}
    </div>
  );
}

export default LikeButton;
