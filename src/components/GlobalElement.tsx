import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

export const useParamsCustom = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [params, setParamsState] = React.useState(
    new URLSearchParams(searchParams)
  );

  const setParams = (key: string, value: string) => {
    const updatedParams = new URLSearchParams(params);
    updatedParams.set(key, value);
    setParamsState(updatedParams);
    router.replace(`${pathname}?${updatedParams.toString()}`);
  };

  const getParams = (key: string) => {
    return searchParams.get(key);
  };

  return { setParams, getParams };
};
