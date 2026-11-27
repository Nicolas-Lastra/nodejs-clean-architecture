import { Movie } from '../../entities/Movie.js'
import { Result } from '../../utils/Result.js'

export class CreateMovieUseCase {
  constructor ({ moviesRepository, idGenerator }) {
    this.moviesRepository = moviesRepository
    this.idGenerator = idGenerator
  }

  async execute ({ title, year, director, duration, poster, rate, genres }) {
    if (!title || !year || !director || !duration || !poster || !rate || !genres) {
      return Result.fail('INVALID_INPUT', 'Minimum inputs not provided.')
    }

    const id = await this.idGenerator.generate()
    const movieExists = await this.moviesRepository.getByTitle(title)
    if (movieExists) return Result.fail('INVALID_TITLE', 'A movie with this title already exists.')

    const movie = new Movie({ id, title, year, director, duration, poster, rate, genres })
    const createdMovie = await this.moviesRepository.create(movie)

    return Result.ok(createdMovie)
  }
}
