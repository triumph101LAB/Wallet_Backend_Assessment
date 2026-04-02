import { Injectable, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { url } from "inspector";

@Injectable()
export class PrismaServices extends PrismaClient implements OnModuleInit{

  constructor(){
    super({
      datasources:{
        db:{
          url:process.e
        }
      }
    })
  }

  async  onModuleInit() {
       await this.$connect()
    }
}