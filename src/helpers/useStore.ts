import { create } from 'zustand'

interface Store {
  isModalOpen: boolean
  toggleModal: () => void
  setModalOpen: (open: boolean) => void
}

const useStore = create<Store>((set) => ({
  isModalOpen: false,
  toggleModal: () => set((state) => ({ isModalOpen: !state.isModalOpen })),
  setModalOpen: (isModalOpen) => set({ isModalOpen }),
}))

export default useStore
