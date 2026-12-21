商品管理システム
1. 概要

  Spring Boot・React・MySQLを使用して開発した「商品管理システム」です。

  管理者と一般ユーザーのログインを想定し、商品の登録・一覧表示・検索・公開状態の切り替え・削除などを行うことができます。

2. 開発目的

  Java・Spring Bootによるバックエンド開発、Reactによるフロントエンド開発、MySQLとのデータベース連携を学び、商品情報を登録・管理できるWebアプリケーションを作成することを目的としています。

3．アプリケーションのURL

  ローカル環境でのアクセス先は以下です。 

  • React（画面）：http://localhost:5173 

  • Spring Boot（バックエンド）：http://localhost:8080 

  パスワード：password 

  ユーザー名：user  

  ユーザー名：admin

4. 主な機能

  認証・ユーザー管理
  - ログイン・ログアウト
  - ユーザーの権限に応じた画面・機能の利用
  
  商品管理
  - 商品の登録（商品名・値段・在庫数）
  - 商品一覧の表示
  - 商品名による検索
  - 商品の公開・非公開の切り替え
  - 商品の削除
  - 公開状態の商品を一般ユーザー向け一覧に表示
  
3. 使用技術

      分類             技術

  バックエンド         Java 21、Spring Boot

  フロントエンド       React、JavaScript、Vite

  データベース         MySQL

  データアクセス       Spring Data JPA、Hibernate

  認証・認可           Spring Security

  ビルドツール         Maven、npm

  開発環境             IntelliJ IDEA

  バージョン管理       Git、GitHub

4. データベース設計

  本システムでは、主に以下のテーブルを使用します。

productinfo7（商品テーブル）

    カラム      内容
  
    id          商品ID（主キー）

  name        商品名

  price       値段

  stock       在庫数

  published   公開状態

app_user7（ユーザーテーブル）

    カラム     内容

    id         ユーザーID（主キー）

  username   ユーザー名

  password   パスワード

  role       ユーザー権限

    ※パスワードはアプリケーション側で適切にハッシュ化して管理してください。実際の設定・実装に合わせて内容を確認してください。

5. 動作環境
- Java 21
- Maven（またはプロジェクトに含まれる Maven Wrapper）
- Node.js / npm
- MySQL
- Webブラウザ
  
6. セットアップ・起動方法
   
6-1. リポジトリを取得

  git clone https://github.com/sinpotter1129-netizen/product-management

  cd developersb_work

6-2. MySQLの準備

  1. MySQLを起動します。

  2. 利用するデータベースを作成します。

  3. src/main/resources/application.propertiesをローカル環境用に作成します。

  4. データベース名、ユーザー名、パスワードを自分の環境に合わせて設定します。

  設定例：

    spring.application.name=developersb_work

    spring.datasource.url=jdbc:mysql://localhost:3306/データベース名

    spring.datasource.username=MySQLのユーザー名

    spring.datasource.password=MySQLのパスワード

    spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

    spring.jpa.hibernate.ddl-auto=update

    spring.jpa.show-sql=true
  
    spring.jpa.properties.hibernate.format_sql=true

    ※ application.propertiesはGitHubに公開しないでください。接続情報は各自のローカル環境で設定してください。

6-3. バックエンド（Spring Boot）の起動

  プロジェクトのルートディレクトリで実行します。

  Windows（Maven Wrapperを使用する場合）：

  .\mvnw.cmd spring-boot:run

  Mavenをインストールしている場合：

  mvn spring-boot:run

6-4. フロントエンド（React）の起動

  別のターミナルを開き、フロントエンドのディレクトリへ移動します。

  cd productform-react

  npm install

  npm run dev

  起動後、ターミナルに表示されるURL（通常はhttp://localhost:5173）をブラウザで開きます。

    ※バックエンドとフロントエンドの両方を起動してください。API接続先などの設定が別途必要な場合は、プロジェクトの設定に従ってください。

7. 画面・データベース設計のスクリーンショット（ER図も含む）

7-1. ログイン画面

  "screenshots/04-product-management.png" "04-login.png"

7-2. 商品一覧画面（管理者）

  "screenshots/02-product-list.png" "02-product-list.png"

7-3. 商品登録画面

  "screenshots/01-login.png" "01-product-management.png"

7-4. 商品管理画面

   "screenshots/03-product-registration.png" "03-product-registration.png"

7-5. 商品一覧画面（一般ユーザー）

  "screenshots/05-product-detail.png" "05-product-list-user.png"

7-6. 商品テーブル_ER図（productinfo7）

  "screenshots/06-login-check.png" "06-productinfo7.png"

7-7. ユーザーテーブル_ER図（app_user7）

  "screenshots/07-system-check.png" "07-app_user7.png"

8. セキュリティ・公開時の注意
- application.properties
  などの接続情報を含むファイルは公開リポジトリに含めないでください。
- パスワードやアクセストークンなどの秘密情報をソースコードやREADMEに記載しないでください。
- 公開前にスクリーンショットへ個人情報や認証情報が写っていないことを確認してください。
  
