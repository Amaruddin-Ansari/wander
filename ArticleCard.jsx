import React from 'react'
import { useNavigate } from 'react-router-dom'

export const ArticleCard = ({ article, index = 0 }) => {
  const navigate = useNavigate()

  const handleCardClick = () => {
    navigate(`/blog?id=${article.id}`)
  }

  return (
    <div 
      className="article-card" 
      style={{ animationDelay: `${index * 100}ms` }}
      onClick={handleCardClick}
    >
      <div className="article-img"> 
        <img src={article.img} alt={article.title} className="w-full h-full object-cover" /> 
      </div>
      <div className="article-body font-poppins">
        <div className="article-meta">
          <span>📅 {article.date}</span>
          <span>🏷️ {article.category}</span>
        </div>
        <h4 className="font-semibold text-dark text-base my-2">{article.title}</h4>
        <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed">{article.excerpt}</p>
      </div>
    </div>
  )
}
