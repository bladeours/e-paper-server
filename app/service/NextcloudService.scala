package service

import com.google.inject.ImplementedBy
import play.api.{Configuration, Logging}
import sttp.client4.quick.*

import javax.inject.*
import scala.concurrent.ExecutionContext

@ImplementedBy(classOf[NextcloudServiceImpl])
trait NextcloudService {
  def getTodos()(implicit ec: ExecutionContext): List[String]
}

@Singleton
class NextcloudServiceImpl @Inject()(val config: Configuration, val iCalService: ICalService) extends NextcloudService with Logging {
  override def getTodos()(implicit ec: ExecutionContext): List[String] = {
    val response = quickRequest
      .get(uri"${config.get[String]("nextcloud.url")}")
      .auth.basic(config.get[String]("nextcloud.user"), config.get[String]("nextcloud.password"))
      .send()

    val todos = response.body.split("\n").filter(_.startsWith("- [")).toList
    todos
  }
}