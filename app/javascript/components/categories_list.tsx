import React, { useState, useEffect } from 'react';

export default function CategoriesList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories');
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
          setLoading(false)
        } else {
          throw new Error('Failed to fetch categories');
          setLoading(true)
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  })

  return (
    <div className="categories-list" >
      {!loading && (
        categories.map((category, index) => (
          <div key={index} class="relative flex flex-col rounded-lg bg-white shadow-sm border border-slate-200">
            <nav class="flex min-w-[240px] flex-col gap-1 p-1.5">
              <div
                role="button"
                class="text-slate-800 flex w-full items-center rounded-md p-3 transition-all hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100"
              >
                <h3>{category.name}</h3>
              </div>
            </nav>
          </div>
        ))
      )}
    </div>
  )
}
