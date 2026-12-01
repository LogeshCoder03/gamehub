import ErrorFallback from "@/components/ErrorFallback";
import GameFilterSection from "@/components/game/GameFilterSection";
import GameCard, { GameSkeleton } from "@/components/game/GameCard";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useDebounce } from "@/hooks/use-debounce";
import { API_BASE_KEY, API_HEADER } from "@/lib/constants";
import type { BaseGameType } from "@/types/gameTypes";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Joystick, RefreshCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PaginationType } from "@/types/commanTypes";

const initialFilters = {
  search: "",
  downloads: "",
  ratings: "",
  launchDate: "",
  type: "",
  popularity: "",
};

export interface FilterProps {
  search: string;
  downloads: string;
  ratings: string;
  type: string;
  popularity: string;
}

const Games = () => {
  const [filter, setFilter] = useState<FilterProps>(initialFilters);
  const [page, setPage] = useState<number>(1);
  const debouncedValue = useDebounce(filter.search, 500);
  const navigate = useNavigate();

  const fetchData = async ():Promise<PaginationType<BaseGameType>> => {
    const url = new URL(`${API_BASE_KEY}/games`);
    url.searchParams.set("page", String(page));
    debouncedValue && url.searchParams.set("search", debouncedValue);
    Object.entries(filter).forEach(([k, v]) => {
      if (k !== "search" && v.trim() !== "all" && v != "") {
        url.searchParams.set(k, v);
      }
    });

    const response = await axios.get(url.toString(), {
      headers: {
        "X-API-KEY": API_HEADER,
      },
    });
    return response.data;
  };
  const { data, isLoading, isError,isRefetching, error, refetch } = useQuery({
    queryKey: ["all_games", filter, debouncedValue, page],
    queryFn: fetchData,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const handleFilter = (key: string, value: string) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };
  
  if (isError)
    return <ErrorFallback message={error.message} onRetry={refetch} />;
  if (data?.data.length === 0) {
    return (
        <div className="flex items-center justify-center h-screen">
                  <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Joystick />
          </EmptyMedia>
          <EmptyTitle>No Games Yet</EmptyTitle>
          <EmptyDescription>
            No games are available
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row justify-center gap-2">
        <Button variant="outline" onClick={async()=>await refetch()}>
          <RefreshCcwIcon data-icon="inline-start" className={`${isRefetching&&"animate-spin duration-200 transition-all"}`} />
          Refresh
        </Button>
        </EmptyContent>
      </Empty>
        </div>
    );
  }
  return (
    <div className="min-h-screen w-full p-2">
      <div className="m-4 text-center">
        <h1 className="font-bold text-3xl">All Games</h1>
      </div>
      <GameFilterSection
        onFiltersChange={handleFilter}
        filters={filter}
        resetFilter={() => setFilter(initialFilters)}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-8 px-2">
        {isLoading
          ? Array.from({ length: 3 }).map((_, idx) => (
              <GameSkeleton key={idx} />
            ))
          : data?.data?.map((game) => (
              <GameCard
                game={game}
                key={game.id}
                onClick={() => navigate(`/games/${game.id}`)}
              />
            ))}
      </div>
      <div className="mt-10 mb-5">
        <Pagination>
          {!isLoading && data?.total_pages != 0 && (
            <PaginationContent>
              {page != 1 && (
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setPage((prev) => prev - 1)}
                  />
                </PaginationItem>
              )}
              {page !== data?.total_pages && (
                <PaginationItem>
                  <PaginationNext onClick={() => setPage((prev) => prev + 1)} />
                </PaginationItem>
              )}
            </PaginationContent>
          )}
        </Pagination>
      </div>
    </div>
  );
};

export default Games;
