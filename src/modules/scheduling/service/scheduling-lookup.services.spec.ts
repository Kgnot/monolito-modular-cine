import { MovieService } from './movie.service';
import { FormatService } from './format.service';
import { LanguageService } from './language.service';
import { ShowSeatStatusService } from './showSeatStatus.service';

describe('Scheduling lookup services', () => {
  it('movie service creates, updates, lists and deletes', async () => {
    const repo = {
      findById: jest.fn(),
      findAll: jest.fn(),
      save: jest.fn(),
      deleteById: jest.fn(),
    } as any;
    const service = new MovieService(repo);

    repo.findById.mockResolvedValue({ id: 'movie-1', title: 'A', durationMin: 90, rating: null, genre: null, synopsis: null, releaseDate: null, directors: null });
    repo.findAll.mockResolvedValue([{ id: 'movie-1', title: 'A', durationMin: 90, rating: null, genre: null, synopsis: null, releaseDate: null, directors: null }]);
    repo.save.mockImplementation(async value => value);

    await service.create('bogota', { title: 'A', durationMin: 90, genre: 'Action', directors: 'Dir', releaseDate: '2026-05-22' });
    expect(repo.save).toHaveBeenCalled();

    const updated = await service.update('bogota', 'movie-1', { title: 'B' });
    expect(updated.title).toBe('B');

    const listed = await service.findAll('bogota');
    expect(listed).toHaveLength(1);

    await service.delete('bogota', 'movie-1');
    expect(repo.deleteById).toHaveBeenCalledWith('movie-1', 'bogota');
  });

  it('format, language and seat status services delegate to repos', async () => {
    const formatRepo = {
      findById: jest.fn().mockResolvedValue({ id: 1, code: '2D' }),
      findAll: jest.fn().mockResolvedValue([{ id: 1, code: '2D' }]),
      save: jest.fn().mockResolvedValue({ id: 1, code: '2D' }),
      deleteById: jest.fn(),
    } as any;
    const languageRepo = {
      findById: jest.fn().mockResolvedValue({ id: 1, code: 'ES' }),
      findAll: jest.fn().mockResolvedValue([{ id: 1, code: 'ES' }]),
      save: jest.fn().mockResolvedValue({ id: 1, code: 'ES' }),
      deleteById: jest.fn(),
    } as any;
    const statusRepo = {
      findById: jest.fn().mockResolvedValue({ id: 1, code: 'AVAILABLE' }),
      findByCode: jest.fn().mockResolvedValue({ id: 1, code: 'AVAILABLE' }),
      findAll: jest.fn().mockResolvedValue([{ id: 1, code: 'AVAILABLE' }]),
      save: jest.fn().mockResolvedValue({ id: 1, code: 'AVAILABLE' }),
      deleteById: jest.fn(),
    } as any;

    const formatService = new FormatService(formatRepo);
    const languageService = new LanguageService(languageRepo);
    const seatStatusService = new ShowSeatStatusService(statusRepo);

    await expect(formatService.findById(1 as any, 'bogota')).resolves.toEqual({ id: 1, code: '2D' });
    await expect(languageService.findAll('bogota')).resolves.toEqual([{ id: 1, code: 'ES' }]);
    await expect(seatStatusService.findByCode('AVAILABLE', 'bogota')).resolves.toEqual({ id: 1, code: 'AVAILABLE' });

    await formatService.create('bogota', { id: 2, code: '3D' });
    await languageService.update('bogota', 1 as any, { code: 'EN' });
    await seatStatusService.delete('bogota', 1 as any);

    expect(formatRepo.save).toHaveBeenCalled();
    expect(languageRepo.save).toHaveBeenCalled();
    expect(statusRepo.deleteById).toHaveBeenCalledWith(1, 'bogota');
  });
});
