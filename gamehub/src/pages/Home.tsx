import HeroSection from "@/components/home/HeroSection";
import { API_BASE_KEY, API_HEADER } from "@/lib/constants";
import axios from "axios";
import { useNavigate } from "react-router";
import { useQueries } from "@tanstack/react-query";
import StaticalSection from "@/components/home/StaticalSection";
import GameSection from "@/components/home/GameSection";
import type { PaginationType } from "@/types/commanTypes";
import type { BaseGameType, GameMetadata } from "@/types/gameTypes";

const Home = () => {
  const navigate = useNavigate();
  const fetchGamesdata = async ():Promise<PaginationType<BaseGameType>> => {
    const response = await axios.get(`${API_BASE_KEY}/games`, {
      headers: {
        "X-API-KEY": API_HEADER,
      },
    });
    return response.data;
  };
  const fetchMetadata = async ():Promise<GameMetadata> => {
    const response = await axios.get(`${API_BASE_KEY}/games/metadata`, {
      headers: {
        "X-API-KEY": API_HEADER,
      },
    });

    return response.data;
  };
  const [gamesData, metadata] = useQueries({
    queries: [
      {
        queryKey: ["games"],
        queryFn: fetchGamesdata,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        retryOnMount: false,
      },
      {
        queryKey: ["metadata"],
        queryFn: fetchMetadata,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
      },
    ],
  });
  const { data: gameData, isLoading, isError, error, refetch } = gamesData;
  const {
    data: gameMeta,
    isLoading: metaLoading,
    error: metaError,
    refetch: metaRefetch,
  } = metadata;
  
  return (
    <div className="p-6 space-y-16">
      <HeroSection onNavigate={(pathName) => navigate(pathName)} />
      <GameSection
        gameData={gameData!}
        isLoading={isLoading}
        isError={isError}
        error={error!}
        onNavigate={(id) => navigate(`/games/${id}`)}
        refetch={refetch}
      />
      <StaticalSection
        isLoading={metaLoading}
        data={gameMeta!}
        error={metaError!}
        refetch={metaRefetch}
      />
    </div>
  );
};

export default Home;