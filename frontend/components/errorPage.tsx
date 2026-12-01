import { Image, Flex, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

const ErrorPage = ({ title }: { title: string }) => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Flex
      direction="column"
      justify="center"
      align="center"
      gap="1rem"
      h="100%"
    >
      <Text size={isMobile ? "md" : "xl"}>Uh oh! An error has occured.</Text>
      <Image
        src="/sleeping-pikachu.png"
        alt="sleeping pikachu"
        w={isMobile ? "15rem" : "20rem"}
        h="auto"
        fit="contain"
      />
      <Text size={isMobile ? "md" : "xl"}>{title}</Text>
    </Flex>
  );
};

export default ErrorPage;
