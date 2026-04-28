import { PostService } from '../../services/post-service'

export async function deletePost(id: string) {
  PostService.delete(id)
}
