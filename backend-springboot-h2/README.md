# ToDo Full Stack Application

This project is a full-stack ToDo application built using Spring Boot for the backend and H2 as the database. It provides a RESTful API for managing ToDo items.

## Features
- Add, update, delete, and retrieve ToDo items.
- User-specific ToDo management.
- In-memory H2 database for data persistence.
- JWT-based authentication for secure access.

## Project Structure
```
backend-springboot-h2/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/in28minutes/rest/webservices/restfulwebservices/
│   │   │       ├── RestfulWebServicesApplication.java
│   │   │       ├── basic/
│   │   │       │   └── BasicAuthenticationSecurityConfiguration.java
│   │   │       ├── jwt/
│   │   │       │   ├── JwtAuthenticationController.java
│   │   │       │   ├── JwtSecurityConfig.java
│   │   │       │   ├── JwtTokenRequest.java
│   │   │       │   ├── JwtTokenResponse.java
│   │   │       │   └── JwtTokenService.java
│   │   │       ├── todo/
│   │   │       │   ├── Todo.java
│   │   │       │   ├── TodoJpaResource.java
│   │   │       │   ├── TodoResource.java
│   │   │       │   ├── TodoService.java
│   │   │       │   └── repository/
│   │   │       │       └── TodoRepository.java
│   │   ├── resources/
│   │       ├── application.properties
│   │       └── data.sql
│   ├── test/
│       └── java/
│           └── com/in28minutes/rest/webservices/restfulwebservices/
│               └── RestfulWebServicesApplicationTests.java
└── target/
```

## Prerequisites
- Java 17 or higher
- Maven 3.8+

## Getting Started
### 1. Unzip the project folder

### 2. Build the Project
```bash
mvn clean install
```

### 3. Run the Application
```bash
mvn spring-boot:run
```

### 4. Access the Application
- The application will be available at `http://localhost:5000`.

## API Endpoints

### ToDo Management
- **GET** `/users/{username}/todos` - Retrieve all ToDo items for a user.
- **POST** `/users/{username}/todos` - Add a new ToDo item.
- **PUT** `/users/{username}/todos/{id}` - Update an existing ToDo item.
- **DELETE** `/users/{username}/todos/{id}` - Delete a ToDo item.

### Authentication
- **POST** `/authenticate` - Authenticate and retrieve a JWT token.

## Database
The application uses an in-memory H2 database. The schema and initial data are defined in `src/main/resources/data.sql`.

### H2 Console
The H2 database console is available at `http://localhost:5000/h2-console`. Use the following credentials:
- **JDBC URL**: `jdbc:h2:mem:testdb`
- **Username**: `sa`
- **Password**: (leave blank)

## Security
The application uses JWT-based authentication. Configure the security settings in `JwtSecurityConfig.java`.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments
- [Spring Boot](https://spring.io/projects/spring-boot)
- [H2 Database](https://www.h2database.com)
- [JWT](https://jwt.io)


## TODO Resource Details
    GET - http://localhost:5000/users/in28minutes/todos
    [
        {
        "id": 10001,
        "username": "John",
        "description": "Learn JPA",
        "targetDate": "2019-06-27T06:30:30.696+0000",
        "done": false
        },
        {
        "id": 10002,
        "username": "David",
        "description": "Learn Data JPA",
        "targetDate": "2019-06-27T06:30:30.700+0000",
        "done": false
        },
        {
        "id": 10003,
        "username": "Raul",
        "description": "Learn Microservices",
        "targetDate": "2019-06-27T06:30:30.701+0000",
        "done": false
        }
    ]
## Retrieve a specific todo
    GET - http://localhost:5000/users/in28minutes/todos/10001
        {
        "id": 10001,
        "username": "Raul",
        "description": "Learn JPA",
        "targetDate": "2019-06-27T06:30:30.696+0000",
        "done": false
        }
        Creating a new todo
        POST to http://localhost:5000/users/in28minutes/todos with BODY of Request given below
        {
        "username": "Raul",
        "description": "Learn to Drive a Car",
        "targetDate": "2030-11-09T10:49:23.566+0000",
        "done": false
        }
        Updating a new todo
        http://localhost:5000/users/in28minutes/todos/10001 with BODY of Request given below
        {
        "id": 10001,
        "username": "David",
        "description": "Learn to Drive a Car",
        "targetDate": "2045-11-09T10:49:23.566+0000",
        "done": false
        }
## DELETE to http://localhost:5000/users/in28minutes/todos/10001


## H2 Schema - Created by Spring Boot Auto Configuration
    Hibernate: drop table todo if exists
    Hibernate: drop table user if exists
    Hibernate: drop sequence if exists hibernate_sequence
    Hibernate: drop sequence if exists user_seq
    Hibernate: create sequence hibernate_sequence start with 1 increment by 1
    Hibernate: create sequence user_seq start with 1 increment by 1
    Hibernate: create table todo (id bigint not null, description varchar(255), is_done boolean not null, target_date timestamp, username varchar(255), primary key (id))
    Hibernate: create table user (id bigint not null, password varchar(100) not null, role varchar(100) not null, username varchar(50) not null, primary key (id))
    Hibernate: alter table user add constraint UK_sb8bbouer5wak8vyiiy4pf2bx unique (username)


## H2 Console
    http://localhost:5000/h2-console
    Use jdbc:h2:mem:testdb as JDBC URL