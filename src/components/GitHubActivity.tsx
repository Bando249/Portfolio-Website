import { useEffect, useState } from "react";
import { HStack, Text } from "@chakra-ui/react";
import { FaGithub } from "react-icons/fa";

interface GitHubUser {
  public_repos: number;
}

interface GitHubRepo {
  name: string;
  language: string | null;
  updated_at: string;
}

const GitHubActivity = () => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);

  useEffect(() => {
    fetch("https://api.github.com/users/Bando249")
      .then((response) => response.json())
      .then((data) => setUser(data));

    fetch(
      "https://api.github.com/users/Bando249/repos?sort=updated&per_page=100",
    )
      .then((response) => response.json())
      .then((data) => setRepos(data));
  }, []);

  if (!user || repos.length === 0) return null;

  const latestRepo = repos[0];

  const languages = repos
    .map((repo) => repo.language)
    .filter((language): language is string => language !== null);

  const primaryLanguage =
    languages.length > 0
      ? languages.reduce((a, b) =>
          languages.filter((language) => language === a).length >=
          languages.filter((language) => language === b).length
            ? a
            : b,
        )
      : "N/A";

  return (
    <HStack gap={3} mt={3} color="gray.500" fontSize="sm" flexWrap="wrap">
      <FaGithub />

      <Text fontWeight="medium" color="gray.400">
        GitHub
      </Text>

      <Text>•</Text>

      <Text>{user.public_repos} repos</Text>

      <Text>•</Text>

      <Text>
        Latest:{" "}
        <Text as="span" color="gray.300">
          {latestRepo.name}
        </Text>
      </Text>

      <Text>•</Text>

      <Text>
        Primary:{" "}
        <Text as="span" color="gray.300">
          {primaryLanguage}
        </Text>
      </Text>
    </HStack>
  );
};

export default GitHubActivity;
