import { Card, Image, Text, Flex } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import useGetMove from "@/hooks/useGetMove";
import LoadPkmnType from "./loadPkmnType";
import { PokemonData } from "@/types/pokemonData";

type Props = {
  moveSet: PokemonData["moves"][number];
  condition: "tm" | "level-up";
};

const MoveSet = ({ moveSet, condition }: Props) => {
  const { move, isLoading } = useGetMove(moveSet.move.name, moveSet.move.url);
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (isLoading || !move) return;

  return (
    <Card
      className="gap-4"
      c="white"
      orientation="vertical"
      bg="var(--secondary) url('/pokeball.png') no-repeat bottom left"
      maw="100%"
      w={isMobile ? "16rem" : "25rem"}
    >
      <Flex direction="row" justify="space-between" align="center" gap="1rem">
        <Text size={isMobile ? "sm" : "md"} tt="capitalize" fw="bold" w="65%">
          {move.name}
        </Text>
        <Flex direction="column" align="end" gap="0.5rem">
          <LoadPkmnType type={move.type.name} isMobile={isMobile} />
          <Image
            src={`/${move.damage_class.name}.png`}
            alt={`${move.damage_class.name}`}
            w={isMobile ? "2rem" : "3rem"}
            h="auto"
            fit="contain"
          />
        </Flex>
      </Flex>
      <Flex
        direction="row"
        justify="center"
        align="center"
        gap="1.5rem"
        h="2.5rem"
      >
        {condition == "level-up" && (
          <Text
            size={isMobile ? "sm" : "md"}
          >{`Lv ${moveSet.version_group_details[0].level_learned_at}`}</Text>
        )}
        <Flex direction="row" align="center" gap="0.5rem">
          <Text size={isMobile ? "xs" : "md"}>POWER:</Text>
          <Text size={isMobile ? "xs" : "md"}>
            {move.power == null ? "━" : move.power}
          </Text>
        </Flex>
        <Flex direction="row" align="center" gap="0.5rem">
          <Text size={isMobile ? "xs" : "md"}>ACC:</Text>
          <Text size={isMobile ? "xs" : "md"}>
            {move.accuracy == null ? "━" : move.accuracy}
          </Text>
        </Flex>
      </Flex>
    </Card>
  );
};

export default MoveSet;
