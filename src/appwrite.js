import { Client, Databases, ID, Query } from 'appwrite'

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID

const client = new Client()
  .setEndpoint('https://fra.cloud.appwrite.io/v1')
  .setProject(PROJECT_ID)

const database = new Databases(client)

/**
 * Update the search count for a given term.
 * If it exists, increment the count.
 * If not, create a new document.
 */
export const updateSearchCount = async (searchTerm, movie) => {
  try {
    // 1. Query for the existing document (limit 1)
    const { documents } = await database.listDocuments(
      DATABASE_ID,
      COLLECTION_ID,
      [
        Query.equal('searchTerm', searchTerm),
        Query.limit(1)
      ]
    )

    const posterUrl = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : null

    // 2. If exists, increment count
    if (documents.length > 0) {
      const doc = documents[0]
      await database.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
        count: (doc.count || 0) + 1,
        movie_id: movie.id,
        poster_url: posterUrl
      })
      return
    }

    // 3. If not exists, create new
    await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
      searchTerm,
      count: 1,
      movie_id: movie.id,
      poster_url: posterUrl
    })
  } catch (error) {
    console.error('Error updating search count:', error)
  }
}

/**
 * Get top trending movies based on count
 */
export const getTrendingMovies = async (limit = 5) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(limit),
      Query.orderDesc('count')
    ])
    return result.documents || []
  } catch (error) {
    console.error('Error fetching trending movies:', error)
    return []
  }
}
