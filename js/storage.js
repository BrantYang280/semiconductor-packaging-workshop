// 进度管理系统
const StorageManager = (() => {
  const STORAGE_KEY = 'semiconductor-packaging-progress';
  const DEFAULT_PROGRESS = {
    masteredRoots: [],
    currentRootIndex: 0,
    lastStudyDate: null,
    studyCount: 0,
    completedChapters: [],
    quizScores: {}
  };

  return {
    getProgress() {
      try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return DEFAULT_PROGRESS;
        const parsed = JSON.parse(data);
        if (!parsed.masteredRoots || !Array.isArray(parsed.masteredRoots)) {
          return DEFAULT_PROGRESS;
        }
        return parsed;
      } catch (error) {
        console.error('Failed to load progress:', error);
        return DEFAULT_PROGRESS;
      }
    },

    saveProgress(progress) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error('Failed to save progress:', error);
      }
    },

    markAsMastered(rootId) {
      const progress = this.getProgress();
      if (!progress.masteredRoots.includes(rootId)) {
        progress.masteredRoots.push(rootId);
      }
      progress.lastStudyDate = new Date().toISOString();
      progress.studyCount++;
      this.saveProgress(progress);
    },

    unmaskAsMastered(rootId) {
      const progress = this.getProgress();
      progress.masteredRoots = progress.masteredRoots.filter(id => id !== rootId);
      this.saveProgress(progress);
    },

    isMastered(rootId) {
      return this.getProgress().masteredRoots.includes(rootId);
    },

    getStatistics() {
      const progress = this.getProgress();
      return {
        mastered: progress.masteredRoots.length,
        total: WordRoots.length,
        completionRate: Math.round((progress.masteredRoots.length / WordRoots.length) * 100),
        studyCount: progress.studyCount,
        lastStudyDate: progress.lastStudyDate
      };
    },

    resetProgress() {
      if (confirm('确定要清除所有学习记录吗？此操作无法撤销。')) {
        localStorage.removeItem(STORAGE_KEY);
        return true;
      }
      return false;
    },

    saveQuizScore(rootId, score) {
      const progress = this.getProgress();
      progress.quizScores[rootId] = score;
      this.saveProgress(progress);
    },

    getQuizScore(rootId) {
      return this.getProgress().quizScores[rootId] || null;
    }
  };
})();
