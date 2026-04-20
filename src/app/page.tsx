'use client';
import { useQuery } from "@apollo/client/react";
import { GET_CHARACTERS } from "@/features/characters/queries";
import { GetCharactersQuery, GetCharactersQueryVariables } from "@/gql/graphql";
import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  const [page, setPage] = useState(1);

  const { data, loading, error } = useQuery<GetCharactersQuery, GetCharactersQueryVariables>(
    GET_CHARACTERS,
    { variables: { page } }
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className={styles.page}>
      <h1>Rick & Morty Characters</h1>
      <div className={styles.grid}>
        {data?.characters?.results?.map((character) => (
          <Link href={`/character/${character?.id}`} key={character?.id} className={styles.card}>
            <img src={character?.image ?? ""} alt={character?.name ?? ""} />
            <div className={styles.cardInfo}>
              <h2>{character?.name}</h2>
              <p className={character?.status === "Alive" ? styles.alive : character?.status === "Dead" ? styles.dead : styles.unknown}>
                {character?.status}
              </p>
            </div>
          </Link>
        ))}
      </div>
      <div className={styles.pagination}>
        <button
          onClick={() => setPage((p) => p - 1)}
          disabled={!data?.characters?.info?.prev}
        >
          Anterior
        </button>
        <span>Página {page} de {data?.characters?.info?.pages}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={!data?.characters?.info?.next}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}