"use client";

import { useCallback, useEffect, useState } from "react";
import {
  LandingViewModel,
  LandingPresenterFactory,
} from "./LandingPresenter";

// Initialize presenter instance once (singleton pattern)
const presenter = LandingPresenterFactory.createClient();

export interface LandingPresenterState {
  viewModel: LandingViewModel | null;
  loading: boolean;
  error: string | null;
  selectedFeature: string | null;
  isContactModalOpen: boolean;
}

export interface LandingPresenterActions {
  loadData: () => Promise<void>;
  selectFeature: (featureId: string) => void;
  clearSelectedFeature: () => void;
  openContactModal: () => void;
  closeContactModal: () => void;
  setError: (error: string | null) => void;
}

/**
 * Custom hook for Landing Page presenter
 * Provides state management and actions for landing page operations
 */
export function useLandingPresenter(
  initialViewModel?: LandingViewModel
): [LandingPresenterState, LandingPresenterActions] {
  const [viewModel, setViewModel] = useState<LandingViewModel | null>(
    initialViewModel || null
  );
  const [loading, setLoading] = useState(!initialViewModel);
  const [error, setError] = useState<string | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  /**
   * Load data from presenter
   */
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const newViewModel = await presenter.getViewModel();
      setViewModel(newViewModel);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      setError(errorMessage);
      console.error("Error loading landing page data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Select a feature to highlight
   */
  const selectFeature = useCallback((featureId: string) => {
    setSelectedFeature(featureId);
  }, []);

  /**
   * Clear selected feature
   */
  const clearSelectedFeature = useCallback(() => {
    setSelectedFeature(null);
  }, []);

  /**
   * Open contact modal
   */
  const openContactModal = useCallback(() => {
    setIsContactModalOpen(true);
  }, []);

  /**
   * Close contact modal
   */
  const closeContactModal = useCallback(() => {
    setIsContactModalOpen(false);
  }, []);

  // Load data on mount if no initial view model
  useEffect(() => {
    if (!initialViewModel) {
      loadData();
    }
  }, [initialViewModel, loadData]);

  return [
    {
      viewModel,
      loading,
      error,
      selectedFeature,
      isContactModalOpen,
    },
    {
      loadData,
      selectFeature,
      clearSelectedFeature,
      openContactModal,
      closeContactModal,
      setError,
    },
  ];
}
