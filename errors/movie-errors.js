export class MovieCreationError extends Error {
  constructor (message) {
    super(message)
    this.name = 'MovieCreationError'
  }
}

export class MovieAlreadyExistsError extends Error {
  constructor (message) {
    super(message)
    this.name = 'MovieExistsError'
  }
}

export class MovieUpdateError extends Error {
  constructor (message) {
    super(message)
    this.name = 'MovieUpdateError'
  }
}
