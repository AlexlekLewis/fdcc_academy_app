import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    query,
    where,
    orderBy
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Player, SquadName } from '@/types/schemas';

// Collection Refs
const playersRef = collection(db, 'players');

// --- Hooks ---

export function usePlayers(squadFilter?: SquadName) {
    return useQuery({
        queryKey: ['players', squadFilter],
        queryFn: async () => {
            let q = query(playersRef);
            if (squadFilter) {
                q = query(playersRef, where('currentSquad', '==', squadFilter));
            }
            // Order by Last Name by default
            q = query(q, orderBy('lastName'));

            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Player));
        }
    });
}

export function usePlayer(id: string) {
    return useQuery({
        queryKey: ['player', id],
        queryFn: async () => {
            const docRef = doc(db, 'players', id);
            const snapshot = await getDoc(docRef);
            if (!snapshot.exists()) throw new Error('Player not found');
            return { id: snapshot.id, ...snapshot.data() } as Player;
        }
    });
}

export function useCreatePlayer() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newPlayer: Omit<Player, 'id'>) => {
            const docRef = await addDoc(playersRef, newPlayer);
            return { id: docRef.id, ...newPlayer };
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['players'] });
        }
    });
}

export function useUpdatePlayer() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: Partial<Player> }) => {
            const docRef = doc(db, 'players', id);
            await updateDoc(docRef, data);
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['player', variables.id] });
            queryClient.invalidateQueries({ queryKey: ['players'] });
        }
    });
}
