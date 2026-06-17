import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Candidate } from '@/types/candidate';

// ── Mock seed data ────────────────────────────────────────────────────────────
const mockCandidates: Candidate[] = [
  {
    id: '1',
    firstName: 'Yasmine',
    lastName: 'Benali',
    email: 'yasmine.benali@example.com',
    phone: '0661234567',
    city: 'Casablanca',
    position: 'Développeur Frontend',
    experience: 3,
    education: 'ingenieur',
    skills: ['React', 'TypeScript', 'Next.js', 'Ant Design', 'Redux'],
    bio: 'Ingénieure passionnée par le développement web moderne et les expériences utilisateur soignées.',
    createdAt: '2026-06-10T09:00:00.000Z',
  },
  {
    id: '2',
    firstName: 'Karim',
    lastName: 'El Mansouri',
    email: 'karim.elmansouri@example.com',
    phone: '0672345678',
    city: 'Rabat',
    position: 'Développeur Backend',
    experience: 5,
    education: 'master',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS'],
    bio: 'Expert backend avec une solide expérience en architecture microservices et déploiement cloud.',
    createdAt: '2026-06-11T11:30:00.000Z',
  },
  {
    id: '3',
    firstName: 'Sara',
    lastName: 'Ouazzani',
    email: 'sara.ouazzani@example.com',
    phone: '0683456789',
    city: 'Marrakech',
    position: 'Data Scientist',
    experience: 2,
    education: 'master',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'Power BI'],
    bio: 'Data scientist junion enthousiaste, spécialisée en NLP et analyse prédictive.',
    createdAt: '2026-06-12T14:00:00.000Z',
  },
];

// ── Slice ─────────────────────────────────────────────────────────────────────
interface CandidatesState {
  list: Candidate[];
  selectedId: string | null;
}

const initialState: CandidatesState = {
  list: mockCandidates,
  selectedId: null,
};

const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidate(state, action: PayloadAction<Omit<Candidate, 'id' | 'createdAt'>>) {
      const newCandidate: Candidate = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      state.list.unshift(newCandidate); // add to top
    },

    selectCandidate(state, action: PayloadAction<string>) {
      state.selectedId = action.payload;
    },

    clearSelection(state) {
      state.selectedId = null;
    },

    removeCandidate(state, action: PayloadAction<string>) {
      state.list = state.list.filter((c) => c.id !== action.payload);
    },
  },
});

export const { addCandidate, selectCandidate, clearSelection, removeCandidate } =
  candidatesSlice.actions;

export default candidatesSlice.reducer;
