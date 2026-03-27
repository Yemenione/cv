import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { letterService } from '../Utils/api';

const DEFAULT_LETTER = {
    id: null,
    title: 'Untitled Cover Letter',
    recipient_name: '',
    recipient_title: '',
    company_name: '',
    job_title: '',
    body: '',
    tone: 'professional',
    language: 'en',
    resume_id: null,
};

export const useCoverLetterStore = create(
    persist(
        (set, get) => ({
            letters: [],
            activeLetter: null,
            isLoading: false,
            error: null,

            setLoading: (loading) => set({ isLoading: loading }),
            setError: (error) => set({ error }),

            fetchLetters: async () => {
                set({ isLoading: true });
                try {
                    const letters = await letterService.getAll();
                    set({ letters, isLoading: false });
                    return letters;
                } catch (error) {
                    set({ error: error.message, isLoading: false });
                    return [];
                }
            },

            saveLetter: async () => {
                const { activeLetter } = get();
                if (!activeLetter) return;

                set({ isLoading: true });
                try {
                    const response = await letterService.save(activeLetter);
                    if (response.id && !activeLetter.id) {
                        set(state => ({
                            activeLetter: { ...state.activeLetter, id: response.id }
                        }));
                    }
                    set({ isLoading: false });
                    // Refresh list locally
                    set(state => ({
                        letters: state.letters.map(l => l.id === response.id ? response.letter : l)
                    }));
                } catch (error) {
                    set({ error: error.message, isLoading: false });
                }
            },

            createLetter: () => {
                const newLetter = {
                    ...DEFAULT_LETTER,
                    title: `New Letter ${get().letters.length + 1}`,
                };
                set((state) => ({
                    activeLetter: newLetter,
                }));
                // We don't save immediately here to avoid empty records
                return 'new';
            },

            setActiveLetter: (id) => {
                if (id === 'new') {
                    get().createLetter();
                    return;
                }
                const letter = get().letters.find(l => l.id === id);
                set({ activeLetter: letter || null });
            },

            updateActiveLetter: (data) => {
                set((state) => {
                    if (!state.activeLetter) return state;
                    const updated = { ...state.activeLetter, ...data };
                    return {
                        activeLetter: updated,
                        letters: state.letters.map(l => l.id === updated.id ? updated : l)
                    };
                });
            },

            deleteLetter: async (id) => {
                set({ isLoading: true });
                try {
                    await letterService.delete(id);
                    set((state) => ({
                        letters: state.letters.filter(l => l.id !== id),
                        activeLetter: state.activeLetter?.id === id ? null : state.activeLetter,
                        isLoading: false
                    }));
                } catch (error) {
                    set({ error: error.message, isLoading: false });
                }
            },
        }),
        {
            name: 'cover-letter-storage',
        }
    )
);
