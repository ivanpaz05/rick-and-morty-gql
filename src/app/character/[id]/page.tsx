'use client';
import { useQuery } from "@apollo/client/react";
import { GET_CHARACTER } from "@/features/characters/queries";
import { GetCharacterQuery, GetCharacterQueryVariables } from "@/gql/graphql";
import { useParams } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";

export default function CharacterDetail() {
  const { id } = useParams<{ id: string }>();

  const { data, loading, error } = useQuery<GetCharacterQuery, GetCharacterQueryVariables>(
    GET_CHARACTER,
    { variables: { id } }
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const character = data?.character;

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.back}>← Volver</Link>
      <div className={styles.card}>
        <img src={character?.image ?? ""} alt={character?.name ?? ""} />
        <div className={styles.info}>
          <h1>{character?.name}</h1>
          <p><span>Estado:</span> {character?.status}</p>
          <p><span>Especie:</span> {character?.species}</p>
          <p><span>Origen:</span> {character?.origin?.name}</p>
        </div>
      </div>
    </div>
  );
}