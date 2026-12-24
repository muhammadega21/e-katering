"use client";

import useQueryParams from "@/libs/useQueryParams";
import Link from "next/link";
import { useRouter } from "next/router";
import { ReactNode, useLayoutEffect } from "react";

type RouterBackProps = {
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
};

type OpenModalProps = {
  className?: string;
  children?: ReactNode;
  modal: TModalRegistered;
  modalPosition?: TModalPostRegistered;
  queries: {
    [key: string]: string;
  };
};

export type TModalRegistered = "tier" | "filter-category";
export type TModalPostRegistered = "center" | "bottom";

export function RouterBack({ className, children, onClick }: RouterBackProps) {
  const router = useRouter();
  return (
    <span
      className={[
        "cursor-pointer",
        className ? className : "absolute inset-0 z-10",
      ].join(" ")}
      onClick={() => {
        onClick && onClick();
        router.back();
      }}
    ></span>
  );
}

export function PreventScrolling() {
  useLayoutEffect(() => {
    document.querySelector("body")!.classList.add("overflow-hidden");
    return () => {
      document.querySelector("body")!.classList.remove("overflow-hidden");
    };
  }, []);

  return null;
}

export function OpenModal({
  className,
  children,
  queries,
  modal,
  modalPosition,
}: OpenModalProps) {
  const queryParams = useQueryParams();
  return (
    <Link
      href={{
        query: {
          ...queryParams,
          ...queries,
          modal,
          "modal-post": modalPosition,
        },
      }}
      className={className}
    >
      {children}
    </Link>
  );
}

export const Modal = () => {
  return <div>Modal</div>;
};
