"use client";
import Link from "next/link";
import { Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

const Footer = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <footer className="flex flex-col gap-1 py-4 text-center border-t w-4/5 mx-auto">
      <Text size={isMobile ? "xs" : "md"}>
        Pokémon data provided by{" "}
        <Link
          className="text-blue-500 underline"
          href="https://pokeapi.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          PokéAPI.
        </Link>
      </Text>
      <Text size={isMobile ? "xs" : "md"}>
        This is an unofficial fan project and is not affiliated with Nintendo,
        Game Freak, or The Pokémon Company.
      </Text>
    </footer>
  );
};

export default Footer;
