import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Home() {
    const [data, setdata] = useState()

    useEffect(() => {
        const check = JSON.parse(localStorage.getItem('Blogs'))
        if (check == null) {
            localStorage.setItem('Blogs', JSON.stringify([]))
        }
        getdata()
    }, [])

    const getdata = () => {
        const temp = JSON.parse(localStorage.getItem('Blogs'))
        setdata(temp)
    }

    const filterdata = (value) => {
        const temp = JSON.parse(localStorage.getItem('Blogs'))
        if (value === 'All') {
            setdata(temp)
        }
        else {
            const filtered = temp.filter((item) => item.category === value)
            setdata(filtered)
        }
    }

    const searchblog = (value) => {
        const temp = JSON.parse(localStorage.getItem('Blogs'))
        const filtered = temp.filter((item) => item.title.toLowerCase().includes(value.toLowerCase()))
        setdata(filtered)
    }

    return (
        <div>
            <div>
                <h1>Blogs</h1>
            </div>
            <div className="home-toolbar">
              <div className="toolbar-group">
                <label htmlFor="category">Category</label>
                <select
                    className="form-control form-select"
                    id="category"
                    name="category"
                    onChange={(e) => {filterdata(e.target.value)}}
                >
                    <option value="All">All Categories</option>
                    <option value="Technology">Technology</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Education">Education</option>
                </select>
              </div>

              <div className="toolbar-group toolbar-group--search">
                <label htmlFor="search">Search</label>
                <input
                    className="form-control search-input"
                    id="search"
                    type="text"
                    placeholder="Search blogs..."
                    onChange={(e) => {searchblog(e.target.value)}}
                />
              </div>
            </div>
            <div className='card-flex'>
                {
                    data?.map((val, i) => {
                        return (
                            <article className="blog-card" key={val.id || i}>
                                <div className="blog-card__content">
                                    <div className="blog-card__body">
                                        <div className="blog-card__header">
                                            <div className="blog-card__title-group">
                                                <h3 className="blog-card__title">{val.title}</h3>
                                                <div className="blog-card__category-row">
                                                    <span className="blog-card__category">{val.category}</span>
                                                    <span className="blog-card__date">{val.date}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="blog-card__excerpt">{val.desc}</p>
                                        </div>
                                    </div>

                                    <footer className="blog-card__footer">
                                        <div className="blog-card__author">
                                            <span className="blog-card__author-name">{val.author || 'Unknown'}</span>
                                        </div>

                                        <Link to={`/blog/${val.id}`} className='blog-card__link'>Read More</Link>
                                    </footer>
                                </div>
                            </article>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Home