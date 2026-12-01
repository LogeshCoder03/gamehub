import { API_BASE_KEY, API_HEADER } from "@/lib/constants";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router";
import type React from "react";
import type { BaseGameType } from "@/types/gameTypes";
import Loader from "@/components/Loader";
import ErrorFallback from "@/components/ErrorFallback";
import second from "@/assests/hero.jpg";
import { motion } from "motion/react";
import {
  Download,
  Star,
  CalendarDays,
  Gamepad2,
  Trophy,
  Monitor,
  Smartphone,
  Flame,
  Building2,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

const GameDetails = () => {
  const { id } = useParams();
  const getGame = async (): Promise<BaseGameType> => {
    const response = await axios.get(`${API_BASE_KEY}/games/${id}`, {
      headers: {
        "X-API-KEY": API_HEADER,
      },
    });
    return response.data;
  };
  const {
    data: game,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["game-details", id],
    queryFn: getGame,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  if (isLoading) return <Loader />;
  if (isError)
    return <ErrorFallback message={error.message} onRetry={refetch} />;
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        {game?.logo && (
          <div className="absolute inset-0 -z-20 border-0">
            <img
              src={second}
              alt=""
              className="h-full w-full object-cover opacity-30"
            />
          </div>
        )}

        {/* <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#080b12] via-[#080b12]/90 to-[#080b12]/40" /> */}
        {/* <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#080b12] via-transparent to-[#080b12]/30" /> */}

        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid items-center gap-12 lg:grid-cols-[1fr_380px]"
          >
            {/* Game information */}
            <div>
              <div className="mb-6 flex flex-wrap gap-2">
                <span
                  key={game?.details.type}
                  className="rounded-full capitalize border bg-accent px-3 py-1 text-xs font-medium backdrop-blur"
                >
                  {game?.details.type}
                </span>
                <span
                  key={game?.details.category}
                  className="rounded-full border bg-accent px-3 py-1 text-xs font-medium backdrop-blur"
                >
                  {game?.details.category}
                </span>
              </div>

              <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
                {game?.name}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 sm:text-lg">
                {game?.description}
              </p>

              {/* Quick stats */}
              <div className="mt-8 flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl p-3">
                    <Download className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-lg font-bold">
                      {game?.details.downloads}
                    </p>
                    <p className="text-xs text-muted-foreground">Downloads</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-xl  p-3">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-lg font-bold">
                      {game?.details.ratings}/5
                    </p>
                    <p className="text-xs text-muted-foreground">User rating</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-xl p-3">
                    <Flame className="h-5 w-5 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-lg font-bold capitalize">
                      {game?.details.popularity}
                    </p>
                    <p className="text-xs text-muted-foreground">Popularity</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-10 flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 rounded-xl  px-6 py-3.5 font-semibold  shadow-lg shadow-primary-500/20 transition hover:bg-primary-400"
                >
                  <Download className="h-5 w-5" />
                  Download Game
                  <ArrowUpRight className="h-4 w-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 rounded-xl border border-border/15 bg-primary/5 px-6 py-3.5 font-semibold transition hover:bg-primary/10"
                >
                  <Trophy className="h-5 w-5" />
                  View Tournaments
                </motion.button>
              </div>
            </div>

            {/* Thumbnail */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              whileHover={{ y: -6 }}
              className="group relative mx-auto w-full max-w-sm"
            >
              <div className="absolute -inset-1 rounded-3xl bg-primary-500/20 opacity-0 blur-xl transition duration-500 group-hover:opacity-100" />

              <div className="relative overflow-hidden rounded-3xl border shadow-2xl">
                <img
                  src={game?.logo}
                  alt={`${game?.name} thumbnail`}
                  className="aspect-4/5 w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 text-secondary">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Featured Games
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">{game?.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Developed by {game?.development_details.founder}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Details section */}
      <section className="mx-auto max-w-7xl px-5 my-10 pb-20 sm:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 lg:grid-cols-[1fr_340px]"
        >
          {/* Main details */}
          <motion.div
            variants={itemVariants}
            className="rounded-3xl border border-border p-6 sm:p-8"
          >
            <div className="mb-8">
              <p className="text-sm font-medium">GAME OVERVIEW</p>
              <h2 className="mt-2 text-2xl font-bold">About this game</h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                {game?.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard
                icon={<Building2 />}
                label="Developed by"
                value={game?.development_details.founder!}
              />

              <InfoCard
                icon={<CalendarDays />}
                label="Launched at"
                value={new Date(
                  game?.development_details.published_at!,
                ).toDateString()}
              />

              <InfoCard
                icon={<Download />}
                label="Total downloads"
                value={String(game?.details.downloads!)}
              />

              <InfoCard
                icon={<Flame />}
                label="Popularity"
                value={game?.details.popularity!}
              />
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.aside variants={itemVariants} className="space-y-6">
            {/* Platforms */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">
                  Available on
                </CardTitle>
              </CardHeader>

              <CardContent>
                {game?.details.available_on.map((platform) => (
                  <div
                    key={platform}
                    className="flex items-center gap-3 rounded-xl bg-card py-3"
                  >
                    {platform === "PC" ? (
                      <Monitor className="h-5 w-5" />
                    ) : platform === "Xbox" ? (
                      <Gamepad2 className="h-5 w-5" />
                    ) : (
                      <Smartphone className="h-5 w-5" />
                    )}

                    <span className="text-sm font-medium capitalize">
                      {platform}
                    </span>
                    <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-400" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Tournament */}
            <Card>
              <CardHeader>
                <CardTitle className="rounded-xl  flex gap-3 items-center">
                  <Trophy className="h-6 w-6 text-cyan-400" />
                  <div className="">
                    <h3 className="font-bold pb-1">Tournaments</h3>
                    <p className="text-xs">Competitive gaming</p>
                  </div>
                </CardTitle>
              </CardHeader>

              <CardContent>
                <div className="flex gap-2 items-center">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      game?.details.is_conduct_tournament
                        ? "bg-emerald-400"
                        : "bg-muted"
                    }`}
                  />

                  <p className="text-sm font-medium">
                    {game?.details.is_conduct_tournament
                      ? "Tournaments available"
                      : "No tournaments available"}
                  </p>
                </div>

                {game?.details.is_conduct_tournament && (
                  <CardDescription className="pt-2">
                    Compete with other players and join community tournaments.
                  </CardDescription>
                )}
              </CardContent>
            </Card>

            {/* Rating */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">
                  Community rating
                </CardTitle>
              </CardHeader>

              <CardContent className="flex gap-4">
                <p className="text-4xl font-black">{game?.details.ratings}</p>

                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {game?.details.ratings} ratings
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.aside>
        </motion.div>
      </section>
    </main>
  );
};

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-border bg-card p-5 transition hover:border-card-500/20 hover:bg-card/5"
    >
      <div className="mb-4 inline-flex rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
        {icon}
      </div>

      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </motion.div>
  );
}

export default GameDetails;
