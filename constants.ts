
import { Board, MaterialType, StudyMaterial, VideoLecture, Product } from './types';

export const CLASSES = [5, 6, 7, 8, 9, 10, 11, 12];
export const SUBJECTS = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Physics', 'Chemistry', 'Biology'];
export const BOARDS = Object.values(Board);

export const MOCK_MATERIALS: StudyMaterial[] = [
  {
    id: 'm1',
    title: 'Calculus Fundamentals Notes',
    class: 12,
    subject: 'Mathematics',
    board: Board.CBSE,
    type: MaterialType.NOTES,
    driveUrl: 'https://docs.google.com/viewer?srcid=1_example_id&pid=explorer&efp=viewer&a=v&chrome=false&embedded=true',
    thumbnail: 'https://picsum.photos/seed/math/400/300'
  },
  {
    id: 'm2',
    title: 'Atomic Structure PYQs',
    class: 11,
    subject: 'Chemistry',
    board: Board.ICSE,
    type: MaterialType.PYQ,
    driveUrl: 'https://docs.google.com/viewer?srcid=2_example_id&pid=explorer&efp=viewer&a=v&chrome=false&embedded=true',
    thumbnail: 'https://picsum.photos/seed/chem/400/300'
  },
  {
    id: 'm3',
    title: 'Cell Biology Summary',
    class: 9,
    subject: 'Biology',
    board: Board.STATE_BOARD,
    type: MaterialType.SUMMARY,
    driveUrl: 'https://docs.google.com/viewer?srcid=3_example_id&pid=explorer&efp=viewer&a=v&chrome=false&embedded=true',
    thumbnail: 'https://picsum.photos/seed/bio/400/300'
  },
];

export const MOCK_VIDEOS: VideoLecture[] = [
  {
    id: 'v3',
    title: 'Class 10th CBSE history subject chapter 6 | Work life and leisure ',
    youtubeId: 'VMDdpbyYI18',
    class: 10,
    subject: 'History',
    chapter: 'Work, Life and Leisure',
    thumbnail: 'https://img.youtube.com/vi/VMDdpbyYI18/maxresdefault.jpg'
  },
  {
    id: 'v1',
    title: 'Understanding Photosynthesis',
    youtubeId: 'pFaBpVoQD4E',
    class: 10,
    subject: 'Science',
    chapter: 'Life Processes',
    thumbnail: 'https://img.youtube.com/vi/pFaBpVoQD4E/0.jpg'
  },
  {
    id: 'v2',
    title: 'Algebraic Identities Explained',
    youtubeId: 'n0_fT_vI_qQ',
    class: 9,
    subject: 'Mathematics',
    chapter: 'Polynomials',
    thumbnail: 'https://img.youtube.com/vi/n0_fT_vI_qQ/0.jpg'
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    type: 'book',
    title: 'RD Sharma Class 10 Math',
    price: 450,
    originalPrice: 599,
    description: 'The ultimate guide for CBSE class 10 mathematics.',
    thumbnail: 'https://picsum.photos/seed/book1/400/500',
    author: 'RD Sharma',
    rating: 4.8
  },
  {
    id: 'p2',
    type: 'course',
    title: 'Master NEET Biology 2024',
    price: 1999,
    originalPrice: 4999,
    description: 'Complete syllabus coverage with expert faculty.',
    thumbnail: 'https://picsum.photos/seed/course1/400/300',
    instructor: 'Dr. Neha Kapoor',
    rating: 4.9
  }
];
