import Link from "next/link";
import { ReactNode } from "react";

interface PostLinkProps {
  postId: string;
  children: ReactNode;
  className?: string;
}

export default function PostLink({
  postId,
  children,
  className = "",
}: PostLinkProps) {
  return (
    <Link href={`/posts/${postId}`} className={className}>
      {children}
    </Link>
  );
}
