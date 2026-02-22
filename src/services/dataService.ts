import { TeamMember, Course, Blog } from '../models/types';
import teamData from '../data/mock/team.json';
import coursesData from '../data/mock/courses.json';
import blogsData from '../data/mock/blogs.json';

class DataService {
  async getTeam(): Promise<TeamMember[]> {
    return teamData as TeamMember[];
  }

  async getCourses(): Promise<Course[]> {
    return coursesData as Course[];
  }

  async getBlogs(): Promise<Blog[]> {
    return blogsData as Blog[];
  }

  async getBlogById(id: number): Promise<Blog | undefined> {
    return (blogsData as Blog[]).find(b => b.id === id);
  }

  async getCourseById(id: string): Promise<Course | undefined> {
    return (coursesData as Course[]).find(c => c.id === id);
  }
}

export const dataService = new DataService();
