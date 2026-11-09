import { useQuery } from "@tanstack/react-query";
import { nationalPokedex } from "@/lib/getNationalPokedex";
import { regionalPokedex } from "@/lib/getRegionalPokedex";
import gameVersion from "@/utils/gameVersion";

const national = () => {
  const { data: natDex } = useQuery({
    queryKey: ["natDex"],
    queryFn: () => nationalPokedex(),
    staleTime: Infinity,
  });
  return natDex;
};

const regional = (ver: keyof typeof gameVersion) => {
  const version = gameVersion[ver];
  const { data: regDex } = useQuery({
    queryKey: ["regDex", ver],
    queryFn: () => regionalPokedex(version.regionalDex),
    staleTime: Infinity,
  });
  return regDex;
};

const pokedex = {
  national,
  regional,
};

export default pokedex;
