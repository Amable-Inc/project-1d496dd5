'use client';

import { useState, useEffect } from 'react';
import { Trash2, Plus, TrendingUp, Calendar, Edit2, Check, X } from 'lucide-react';

interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  time: string;
}

export default function CalorieTracker() {
  const [foodEntries, setFoodEntries] = useState<FoodEntry[]>([]);
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [dailyGoal, setDailyGoal] = useState(2000);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [tempGoal, setTempGoal] = useState('2000');

  // Load daily goal from localStorage on mount
  useEffect(() => {
    const savedGoal = localStorage.getItem('dailyCalorieGoal');
    if (savedGoal) {
      const goal = Number(savedGoal);
      setDailyGoal(goal);
      setTempGoal(goal.toString());
    }
  }, []);

  const totalCalories = foodEntries.reduce((sum, entry) => sum + entry.calories, 0);
  const percentageOfGoal = Math.min((totalCalories / dailyGoal) * 100, 100);
  const remainingCalories = dailyGoal - totalCalories;

  const addFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (foodName.trim() && calories && Number(calories) > 0) {
      const newEntry: FoodEntry = {
        id: Date.now().toString(),
        name: foodName.trim(),
        calories: Number(calories),
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      setFoodEntries([newEntry, ...foodEntries]);
      setFoodName('');
      setCalories('');
    }
  };

  const removeFood = (id: string) => {
    setFoodEntries(foodEntries.filter(entry => entry.id !== id));
  };

  const startEditingGoal = () => {
    setIsEditingGoal(true);
    setTempGoal(dailyGoal.toString());
  };

  const saveGoal = () => {
    const newGoal = Number(tempGoal);
    if (newGoal > 0 && newGoal <= 10000) {
      setDailyGoal(newGoal);
      localStorage.setItem('dailyCalorieGoal', newGoal.toString());
      setIsEditingGoal(false);
    }
  };

  const cancelEditGoal = () => {
    setIsEditingGoal(false);
    setTempGoal(dailyGoal.toString());
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-600 rounded-xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Calorie Tracker</h1>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="w-4 h-4" />
            <p className="text-sm">{today}</p>
          </div>
        </div>

        {/* Daily Summary Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Today's Calories</p>
              <p className="text-4xl font-bold text-gray-900">{totalCalories}</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-sm text-gray-500">of</p>
                {isEditingGoal ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      value={tempGoal}
                      onChange={(e) => setTempGoal(e.target.value)}
                      className="w-20 px-2 py-1 text-sm border border-emerald-500 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      autoFocus
                    />
                    <button
                      onClick={saveGoal}
                      className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                      title="Save"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={cancelEditGoal}
                      className="p-1 text-gray-400 hover:bg-gray-100 rounded transition-colors"
                      title="Cancel"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-gray-500">{dailyGoal} goal</span>
                    <button
                      onClick={startEditingGoal}
                      className="p-1 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                      title="Edit goal"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600 mb-1">Remaining</p>
              <p className={`text-2xl font-bold ${remainingCalories >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {remainingCalories >= 0 ? remainingCalories : 0}
              </p>
              <p className="text-xs text-gray-500 mt-1">calories</p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  percentageOfGoal < 80 ? 'bg-emerald-600' : percentageOfGoal < 100 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${percentageOfGoal}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 text-right">{percentageOfGoal.toFixed(0)}% of daily goal</p>
          </div>
        </div>

        {/* Add Food Form */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Add Food</h2>
          <form onSubmit={addFood} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Food name (e.g., Chicken Salad)"
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <input
              type="number"
              placeholder="Calories"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="w-full sm:w-32 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {/* Food Entries List */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Today's Meals</h2>
          
          {foodEntries.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 text-sm">No food entries yet. Start tracking your meals!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {foodEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{entry.name}</p>
                    <p className="text-sm text-gray-500">{entry.time}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-semibold text-emerald-600">{entry.calories} cal</span>
                    <button
                      onClick={() => removeFood(entry.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Remove food"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Stats */}
        {foodEntries.length > 0 && (
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl shadow border border-gray-100 p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">Meals</p>
              <p className="text-2xl font-bold text-gray-900">{foodEntries.length}</p>
            </div>
            <div className="bg-white rounded-xl shadow border border-gray-100 p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">Average</p>
              <p className="text-2xl font-bold text-gray-900">{Math.round(totalCalories / foodEntries.length)}</p>
            </div>
            <div className="bg-white rounded-xl shadow border border-gray-100 p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">Status</p>
              <p className="text-2xl">
                {remainingCalories > 500 ? '🟢' : remainingCalories > 0 ? '🟡' : '🔴'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
