import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';

describe('Notebooks Controller', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  const mockedNotebooksArr: Notebook[] = [
    { id: 1, title: 'HP', content: 'no prende' },
    { id: 2, title: 'Lenovo', content: 'tiene virus' },
    { id: 3, title: 'Acer', content: 'cambio de disco solido' },
  ];

  const mockedNotebooksService = {
    findAll: jest.fn().mockResolvedValue(mockedNotebooksArr),
    create: jest.fn().mockResolvedValue(mockedNotebooksArr[1]),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          useValue: mockedNotebooksService,
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('debería estar definido el controller', () => {
    expect(controller).toBeDefined();
  });

  it('debería devolver todas las notebooks', async () => {
    await expect(controller.findAll()).resolves.toEqual(mockedNotebooksArr);
  });

  it('debería crear una notebook', async () => {
    await expect(controller.create(mockedNotebooksArr[1])).resolves.toEqual(
      mockedNotebooksArr[1],
    );
  });

  it('debería lanzar HttpException si findAll falla', async () => {
    mockedNotebooksService.findAll.mockRejectedValue(new Error('fail'));

    await expect(controller.findAll()).rejects.toMatchObject({
      response: 'Error retrieving notebooks',
      status: 500,
    });
  });

  it('debería lanzar HttpException si create falla', async () => {
    mockedNotebooksService.create.mockRejectedValue(new Error('fail'));

    await expect(controller.create(mockedNotebooksArr[1])).rejects.toMatchObject({
      response: 'Error creating notebook',
      status: 400,
    });
  });
});
