import { Injectable, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaServices extends PrismaClient implements OnModuleInit{

  constructor(){
    super({
      datasources:{
        db:{
          
        }
      }
    })
  }

  async  onModuleInit() {
       await this.$connect()
    }
}